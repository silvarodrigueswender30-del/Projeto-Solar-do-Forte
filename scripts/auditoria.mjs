import { spawn, execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import { chromium } from 'file:///C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-eliiy-zita-pedro/05-motion/anuncio-v2/motion-engine/node_modules/playwright-core/index.mjs';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_DIR = path.resolve(__dirname, '..');
const PROJ_DIR = path.resolve(SITE_DIR, '..');
const QA_DIR = path.join(PROJ_DIR, '06-qa');
const SHOTS_DIR = path.join(QA_DIR, 'screenshots-fase2');
const PARIDADE_DIR = path.join(QA_DIR, 'paridade');
const LH_DIR = path.join(QA_DIR, 'lighthouse');
const GABARITO_DIR = path.join(PROJ_DIR, '03-design', 'paridade', 'GABARITO-VISUAL');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

fs.mkdirSync(SHOTS_DIR, { recursive: true });
fs.mkdirSync(PARIDADE_DIR, { recursive: true });
fs.mkdirSync(LH_DIR, { recursive: true });

// 1. Varredura de direitos autorais
console.log('1) Rodando varredura de direitos autorais...');
execSync('node scripts/varredura-direitos.mjs', { cwd: SITE_DIR, stdio: 'inherit' });

// 2. Build Next.js
if (!process.argv.includes('--skip-build')) {
  console.log('2) Executando next build...');
  execSync('npm run build', { cwd: SITE_DIR, stdio: 'inherit' });
}

// 3. Subir next start em porta dedicada (4188)
const PORT = 4188;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const nextBin = path.join(SITE_DIR, 'node_modules', 'next', 'dist', 'bin', 'next');
const srv = spawn(process.execPath, [nextBin, 'start', '-p', String(PORT), '-H', '127.0.0.1'], {
  cwd: SITE_DIR,
  stdio: ['ignore', 'pipe', 'pipe'],
  detached: false,
});
srv.stderr?.on('data', (d) => console.error('[next]', d.toString().trim()));

async function waitForServer(url, timeoutMs = 35000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error('Timeout waiting for next start');
}

await waitForServer(BASE_URL);
console.log('3) Servidor Next.js ativo em', BASE_URL);

const browser = await chromium.launch({
  executablePath: CHROME_PATH,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu-sandbox'],
});
let browserClosed = false;

const report = {
  date: new Date().toISOString(),
  routesChecked: [],
  viewports: {},
  consoleErrors: [],
  forbiddenPublicMatches: [],
  jsonLdValid: false,
  noJsOk: false,
  reducedMotionOk: false,
  axeViolations: [],
  lighthouseMobile: null,
  passed: true,
};

try {
  // 4. Gerar OG 1200x630 PNG real com logo oficial monocromatica e paleta de luxo (Tema 1)
  const ogPng = path.join(SITE_DIR, 'public', 'og-itamambuca-1200x630.png');
  {
    const ogPage = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await ogPage.setContent(`
      <body style="margin:0;width:1200px;height:630px;background:radial-gradient(circle at 80% 20%, #16273C 0%, #081A2F 70%);color:#F9F7F3;font-family:sans-serif;display:flex;flex-direction:column;justify-content:space-between;padding:64px;box-sizing:border-box;">
        <img src="${BASE_URL}/brand/logo-itamambuca-mono-light.svg" style="height:82px;width:auto;align-self:flex-start;" />
        <div>
          <div style="font-size:18px;letter-spacing:0.14em;text-transform:uppercase;color:#D9C896;font-weight:600;">Praia de Itamambuca · Ubatuba - SP</div>
          <div style="font-size:52px;line-height:1.1;font-weight:600;margin-top:16px;max-width:940px;">Entre o Rio Itamambuca e o mar, em 100.000 m² de Mata Atlântica.</div>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:20px;color:#d6cec2;border-top:1px solid rgba(250,247,242,0.18);padding-top:24px;">
          <span>Hotel 4 estrelas pé na areia · 76 apartamentos</span>
          <span>itamambuca.com.br</span>
        </div>
      </body>
    `);
    await ogPage.screenshot({ path: ogPng });
    await ogPage.close();
  }

  // 5. Verificar todas as subpaginas SEO + JSON-LD
  const routes = [
    '/',
    '/acomodacoes',
    '/acomodacoes/suite-luxo',
    '/acomodacoes/bangalo',
    '/acomodacoes/suite-master',
    '/gastronomia',
    '/spa-armazen',
    '/lazer-e-eco',
    '/casamentos-e-eventos',
    '/galeria',
    '/localizacao',
    '/faq',
  ];
  const checkPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  for (const rt of routes) {
    const resp = await checkPage.goto(BASE_URL + rt, {
      waitUntil: rt === '/casamentos-e-eventos' ? 'load' : 'networkidle',
      timeout: 45000,
    });
    const status = resp ? resp.status() : 0;
    const h1Count = await checkPage.locator('h1').count();
    const title = await checkPage.title();
    report.routesChecked.push({ route: rt, status, h1Count, title });
    if (status !== 200 || h1Count !== 1) report.passed = false;
    if (rt.startsWith('/acomodacoes/')) {
      const slug = rt.split('/').pop();
      await checkPage.evaluate(() => document.fonts.ready);
      await checkPage.waitForTimeout(250);
      await checkPage.screenshot({ path: path.join(SHOTS_DIR, `room-${slug}-1440.png`) });
    }
  }
  await checkPage.setViewportSize({ width: 390, height: 844 });
  for (const rt of ['/acomodacoes/suite-luxo', '/acomodacoes/bangalo', '/acomodacoes/suite-master']) {
    const slug = rt.split('/').pop();
    await checkPage.goto(BASE_URL + rt, { waitUntil: 'networkidle' });
    await checkPage.evaluate(() => document.fonts.ready);
    await checkPage.waitForTimeout(250);
    await checkPage.screenshot({ path: path.join(SHOTS_DIR, `room-${slug}-390.png`) });
  }
  await checkPage.close();

  // 6. Checagens nos 4 viewports (375, 390, 768, 1440) + screenshots + axe-core
  const axeSource = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

  for (const vp of [
    { name: '375', width: 375, height: 812 },
    { name: '390', width: 390, height: 844 },
    { name: '768', width: 768, height: 1024 },
    { name: '1440', width: 1440, height: 900 },
  ]) {
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
    page.on('console', (m) => { if (m.type() === 'error') report.consoleErrors.push(`${vp.name}: ${m.text()}`); });
    page.on('pageerror', (e) => report.consoleErrors.push(`${vp.name}: ${e.message}`));

    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(800);

    // Trigger scroll to capture settled sections
    const docH = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y <= docH; y += 450) {
      await page.evaluate((pos) => window.scrollTo(0, pos), y);
      await page.waitForTimeout(40);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);

    await page.evaluate(async () => {
      const pending = [...document.querySelectorAll('img')].filter((i) => !i.complete || i.naturalWidth === 0);
      if (!pending.length) return;
      await Promise.race([
        Promise.all(
          pending.map(
            (img) =>
              new Promise((res) => {
                if (img.complete && img.naturalWidth > 0) return res();
                img.addEventListener('load', res, { once: true });
                img.addEventListener('error', res, { once: true });
              })
          )
        ),
        new Promise((res) => setTimeout(res, 1500)),
      ]);
    });

    const domCheck = await page.evaluate(() => {
      const overflowX = document.documentElement.scrollWidth > window.innerWidth + 1;
      const txt = document.body.innerText;
      const bad = [];
      for (const re of [/\[A CONFIRMAR\]/i, /Fonte:/i, /Foto não enviada/i, /MODO REVISÃO/i]) {
        if (re.test(txt)) bad.push(re.source);
      }
      const imgs = [...document.querySelectorAll('img')];
      const brokenImgs = imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src);
      const smallTargets = [...document.querySelectorAll('a, button')].filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && (r.width < 40 || r.height < 40);
      }).map((el) => `${el.tagName}:${el.textContent?.trim().slice(0, 20)}:${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`);
      const ldScripts = [...document.querySelectorAll('script[type="application/ld+json"]')];
      let jsonLdOk = ldScripts.length >= 2;
      for (const s of ldScripts) {
        try { JSON.parse(s.textContent || ''); } catch { jsonLdOk = false; }
      }
      return { overflowX, bad, brokenImgs, smallTargetsCount: smallTargets.length, smallTargets: smallTargets.slice(0, 8), jsonLdOk, docHeight: document.body.scrollHeight };
    });

    if (vp.name === '1440') {
      report.jsonLdValid = domCheck.jsonLdOk;
      await page.addScriptTag({ content: axeSource });
      const axeRes = await page.evaluate(async () => {
        // @ts-ignore
        return await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] });
      });
      report.axeViolations = axeRes.violations
        .filter((v) => v.impact === 'critical' || v.impact === 'serious')
        .map((v) => ({ id: v.id, impact: v.impact, count: v.nodes.length, help: v.help }));
      if (report.axeViolations.length > 0) report.passed = false;
    }

    report.viewports[vp.name] = domCheck;
    if (domCheck.bad.length) report.forbiddenPublicMatches.push(...domCheck.bad);
    if (domCheck.overflowX || domCheck.brokenImgs.length > 0) report.passed = false;

    await page.screenshot({ path: path.join(SHOTS_DIR, `full-${vp.name}.png`), fullPage: true });

    // Capturar secoes S01-S11 em 1440 e 390
    if (vp.name === '1440' || vp.name === '390') {
      const sections = await page.locator('main > section, footer').all();
      for (let i = 0; i < sections.length; i++) {
        const sec = sections[i];
        await sec.scrollIntoViewIfNeeded();
        await page.waitForTimeout(250);
        const fname = `S${String(i + 1).padStart(2, '0')}-${vp.name}.png`;
        await page.screenshot({ path: path.join(SHOTS_DIR, fname) });
      }
    }

    await page.close();
  }

  // 6B. Comparativo das 3 Paletas (?tema=1, ?tema=2, ?tema=3) + axe WCAG AA nos 3 temas
  const TEMAS_DIR = path.join(QA_DIR, 'temas');
  fs.mkdirSync(TEMAS_DIR, { recursive: true });
  report.axeByTheme = {};
  const themeShots = { '1440': {}, '390': {} };

  for (const tema of ['1', '2', '3']) {
    for (const vp of [
      { name: '1440', width: 1440, height: 900 },
      { name: '390', width: 390, height: 844 },
    ]) {
      const tp = await browser.newPage({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
      await tp.goto(`${BASE_URL}/?tema=${tema}`, { waitUntil: 'networkidle' });
      await tp.evaluate(() => document.fonts.ready);
      await tp.waitForTimeout(1400);

      if (vp.name === '1440') {
        await tp.addScriptTag({ content: axeSource });
        const axeT = await tp.evaluate(async () => {
          // @ts-ignore
          return await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] });
        });
        const crit = axeT.violations
          .filter((v) => v.impact === 'critical' || v.impact === 'serious')
          .map((v) => ({ id: v.id, impact: v.impact, count: v.nodes.length, help: v.help }));
        report.axeByTheme[tema] = crit;
        if (crit.length > 0) report.passed = false;
      }

      const targets = [
        { key: 'S01', sel: '#topo' },
        { key: 'S03', sel: '#acomodacoes' },
        { key: 'S08', sel: 'section[aria-label*="Galeria de paisagens"]' },
        { key: 'S11', sel: 'footer' },
      ];
      themeShots[vp.name][tema] = {};
      for (const tgt of targets) {
        const loc = tp.locator(tgt.sel).first();
        await loc.scrollIntoViewIfNeeded();
        await tp.waitForTimeout(250);
        const buf = await tp.screenshot();
        themeShots[vp.name][tema][tgt.key] = buf.toString('base64');
      }
      await tp.close();
    }
  }

  for (const vpName of ['1440', '390']) {
    const isMobile = vpName === '390';
    const w = isMobile ? 1240 : 1500;
    const cellH = isMobile ? 380 : 250;
    const rowsHtml = ['S01', 'S03', 'S08', 'S11']
      .map((sec) => {
        const cols = ['1', '2', '3']
          .map((t) => {
            const label = t === '1' ? 'Tema 1 (Areia & Bronze)' : t === '2' ? 'Tema 2 (Azul-Tinta & Champanhe)' : 'Tema 3 (Pedra, Terracota & Grafite)';
            return `<div><div style="font-size:12px;margin-bottom:4px;color:#ddd">${sec} · ${label}</div><img src="data:image/png;base64,${themeShots[vpName][t][sec]}" style="width:100%;height:${cellH}px;object-fit:contain;background:#1a1714;border:1px solid #333"/></div>`;
          })
          .join('');
        return `<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:14px">${cols}</div>`;
      })
      .join('');
    const totalH = (cellH + 34) * 4 + 28;
    const compThemePage = await browser.newPage({ viewport: { width: w, height: totalH } });
    await compThemePage.setContent(`<body style="margin:0;padding:12px;background:#111;color:#fff;font-family:sans-serif;box-sizing:border-box">${rowsHtml}</body>`);
    await compThemePage.screenshot({ path: path.join(TEMAS_DIR, `comparativo-${vpName}.png`) });
    await compThemePage.close();
  }

  // 7. Teste sem JavaScript
  const noJsCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
  const noJsPage = await noJsCtx.newPage();
  await noJsPage.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  report.noJsOk = await noJsPage.evaluate(() => {
    const h1 = document.querySelector('h1');
    return Boolean(h1 && h1.textContent && h1.textContent.length > 20 && getComputedStyle(h1).opacity === '1');
  });
  await noJsCtx.close();
  if (!report.noJsOk) report.passed = false;

  // 8. Teste prefers-reduced-motion
  const rmCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const rmPage = await rmCtx.newPage();
  await rmPage.goto(BASE_URL, { waitUntil: 'networkidle' });
  await rmPage.waitForTimeout(300);
  report.reducedMotionOk = await rmPage.evaluate(() => {
    const h1 = document.querySelector('h1');
    return Boolean(h1 && getComputedStyle(h1).opacity === '1');
  });
  await rmCtx.close();

  // 9. Gravar videos de rolagem 1440 e 390
  for (const rv of [
    { name: '1440', w: 1440, h: 900, out: path.join(QA_DIR, 'rolagem-novo-1440.mp4') },
    { name: '390', w: 390, h: 844, out: path.join(QA_DIR, 'rolagem-novo-390.mp4') },
  ]) {
    const vPage = await browser.newPage({ viewport: { width: rv.w, height: rv.h }, deviceScaleFactor: 1 });
    await vPage.goto(BASE_URL, { waitUntil: 'networkidle' });
    await vPage.evaluate(() => document.fonts.ready);
    await vPage.waitForTimeout(400);
    const totalH = await vPage.evaluate(() => document.body.scrollHeight - window.innerHeight);
    const ff = spawn('ffmpeg', [
      '-y', '-v', 'error',
      '-f', 'image2pipe', '-vcodec', 'png', '-r', '30', '-i', 'pipe:0',
      '-vf', `scale=${rv.w}:${rv.h},fps=60,format=yuv420p`,
      '-c:v', 'libx264', '-crf', '22', '-preset', 'fast', '-movflags', '+faststart',
      rv.out,
    ], { stdio: ['pipe', 'inherit', 'inherit'] });
    const ffDone = new Promise((res, rej) => ff.on('close', (c) => (c === 0 ? res() : rej(new Error(`ffmpeg ${c}`)))));
    for (let s = 0; s <= 150; s++) {
      const p = s / 150;
      const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      await vPage.evaluate((y) => window.scrollTo(0, y), Math.round(totalH * ease));
      await vPage.waitForTimeout(10);
      const buf = await vPage.screenshot({ type: 'png' });
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    }
    ff.stdin.end();
    await ffDone;
    await vPage.close();
  }

  // 10. Montar pranchas lado a lado + sobreposicao 50% contra GABARITO-VISUAL
  const pairs = [
    ['01-hero-split.png', 'S01-1440.png', 'comp-S01.png'],
    ['02-showcase-marquee.png', 'S02-1440.png', 'comp-S02.png'],
    ['03-portfolio-grid.png', 'S03-1440.png', 'comp-S03.png'],
    ['04-stats-arch.png', 'S04-1440.png', 'comp-S04.png'],
    ['05-tailored-solutions.png', 'S05-1440.png', 'comp-S05.png'],
    ['06-venn-ownership.png', 'S06-1440.png', 'comp-S06.png'],
    ['07-advantages-grid.png', 'S07-1440.png', 'comp-S07.png'],
    ['08-property-mosaic.png', 'S08-1440.png', 'comp-S08.png'],
    ['09-partners-faq.png', 'S09-1440.png', 'comp-S09.png'],
    ['10-cta-banner.png', 'S10-1440.png', 'comp-S10.png'],
    ['11-footer.png', 'S11-1440.png', 'comp-S11.png'],
  ];
  for (const [refName, newName, outName] of pairs) {
    const refPath = path.join(GABARITO_DIR, refName);
    const newPath = path.join(SHOTS_DIR, newName);
    if (fs.existsSync(refPath) && fs.existsSync(newPath)) {
      const refB64 = fs.readFileSync(refPath).toString('base64');
      const newB64 = fs.readFileSync(newPath).toString('base64');
      const compPage = await browser.newPage({ viewport: { width: 1500, height: 340 } });
      await compPage.setContent(`
        <body style="margin:0;background:#111;color:#fff;font-family:sans-serif;display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;padding:8px;box-sizing:border-box;">
          <div><div style="font-size:11px;margin-bottom:4px">REF GABARITO: ${refName}</div><img src="data:image/png;base64,${refB64}" style="width:100%;height:300px;object-fit:contain;background:#222"/></div>
          <div><div style="font-size:11px;margin-bottom:4px">NOVO 1440: ${newName}</div><img src="data:image/png;base64,${newB64}" style="width:100%;height:300px;object-fit:contain;background:#222"/></div>
          <div style="position:relative;"><div style="font-size:11px;margin-bottom:4px">SOBREPOSICAO 50%</div>
            <div style="position:relative;height:300px;background:#222;">
              <img src="data:image/png;base64,${refB64}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;"/>
              <img src="data:image/png;base64,${newB64}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0.5;"/>
            </div>
          </div>
        </body>
      `);
      await compPage.screenshot({ path: path.join(PARIDADE_DIR, outName) });
      await compPage.close();
    }
  }

  if (!browserClosed) {
    await browser.close();
    browserClosed = true;
  }

  // 11. Lighthouse Mobile
  console.log('4) Executando Lighthouse Mobile...');
  const lhOut = path.join(LH_DIR, 'mobile');
  const lhJson = `${lhOut}.report.json`;
  const lhTmp = 'C:\\Users\\Teste\\.gemini\\antigravity\\brain\\e610e5af-cf67-4275-b6bf-abcd08abe187\\scratch\\lh-tmp';
  fs.mkdirSync(lhTmp, { recursive: true });
  if (fs.existsSync(lhJson)) fs.unlinkSync(lhJson);
  try {
    execSync(
      `npx.cmd lighthouse ${BASE_URL}/ --output=json --output=html --output-path="${lhOut}" --chrome-flags="--headless=new --no-sandbox --disable-gpu" --only-categories=performance,accessibility,best-practices,seo --quiet`,
      {
        cwd: SITE_DIR,
        stdio: 'inherit',
        env: { ...process.env, CHROME_PATH, TMP: lhTmp, TEMP: lhTmp },
      }
    );
  } catch (lhErr) {
    if (!fs.existsSync(lhJson)) throw lhErr;
    console.warn('Lighthouse cleanup warning ignorado (relatorio salvo com sucesso).');
  }
  if (fs.existsSync(lhJson)) {
    const lh = JSON.parse(fs.readFileSync(lhJson, 'utf8'));
    report.lighthouseMobile = {
      performance: Math.round(lh.categories.performance.score * 100),
      accessibility: Math.round(lh.categories.accessibility.score * 100),
      bestPractices: Math.round(lh.categories['best-practices'].score * 100),
      seo: Math.round(lh.categories.seo.score * 100),
      lcp: lh.audits['largest-contentful-paint'].displayValue,
      cls: lh.audits['cumulative-layout-shift'].displayValue,
    };
    if (report.lighthouseMobile.performance < 90 || report.lighthouseMobile.accessibility < 95 || report.lighthouseMobile.seo < 90) {
      report.passed = false;
    }
  }
} finally {
  if (!browserClosed) await browser.close();
  try { srv.kill(); } catch {}
}

if (report.consoleErrors.length > 0 || report.forbiddenPublicMatches.length > 0 || !report.jsonLdValid || !report.reducedMotionOk) {
  report.passed = false;
}

const md = `# Auditoria Completa — Itamambuca Eco Resort

- **Data:** ${report.date}
- **Status:** ${report.passed ? 'APROVADO' : 'REPROVADO'}
- **Console errors:** ${report.consoleErrors.length}
- **Termos proibidos visíveis:** ${report.forbiddenPublicMatches.length}
- **JSON-LD válido:** ${report.jsonLdValid}
- **Sem JavaScript (SSR legível):** ${report.noJsOk}
- **prefers-reduced-motion:** ${report.reducedMotionOk}
- **Axe WCAG AA (critical/serious):** ${report.axeViolations.length} | **Por tema (1/2/3):** ${JSON.stringify({ t1: report.axeByTheme['1']?.length ?? 0, t2: report.axeByTheme['2']?.length ?? 0, t3: report.axeByTheme['3']?.length ?? 0 })}
- **Lighthouse Mobile:** ${JSON.stringify(report.lighthouseMobile)}

\`\`\`json
${JSON.stringify(report, null, 2)}
\`\`\`
`;

fs.writeFileSync(path.join(QA_DIR, 'AUDITORIA-ULTIMA.md'), md, 'utf8');
console.log('AUDITORIA FINAL:', JSON.stringify({ passed: report.passed, lh: report.lighthouseMobile, axe: report.axeViolations.length, console: report.consoleErrors.length }));
if (!report.passed) process.exit(1);
