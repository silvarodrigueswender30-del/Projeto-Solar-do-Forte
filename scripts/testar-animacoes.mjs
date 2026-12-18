import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { chromium } from 'file:///C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-eliiy-zita-pedro/05-motion/anuncio-v2/motion-engine/node_modules/playwright-core/index.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_DIR = path.resolve(__dirname, '..');
const PROJ_DIR = path.resolve(SITE_DIR, '..');
const QA_DIR = path.join(PROJ_DIR, '06-qa');
const REF_FRAMES_DIR = path.join(PROJ_DIR, '03-design', 'paridade', 'frames-30fps');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

fs.mkdirSync(QA_DIR, { recursive: true });

const PORT = 4189;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const nextBin = path.join(SITE_DIR, 'node_modules', 'next', 'dist', 'bin', 'next');
const srv = spawn(process.execPath, [nextBin, 'start', '-p', String(PORT), '-H', '127.0.0.1'], {
  cwd: SITE_DIR,
  stdio: ['ignore', 'pipe', 'pipe'],
});

async function waitForServer(url, timeoutMs = 35000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error('Timeout waiting for next start on ' + PORT);
}

await waitForServer(BASE_URL);
console.log('Servidor de teste de animacoes ativo em', BASE_URL);

const browser = await chromium.launch({
  executablePath: CHROME_PATH,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu-sandbox'],
});

const results = [];

function record(id, measured, implemented, ok, proof) {
  results.push({ id, measured, implemented, status: ok ? 'OK' : 'FALHOU', proof });
  console.log(`[${ok ? 'OK' : 'FALHOU'}] ${id} -> ${proof}`);
}

try {
  // 1. HERO 15fps Contact Sheet (primeiros 3 segundos = 45 frames @ 66.7ms) vs Referencia
  const heroPage = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  await heroPage.goto(BASE_URL, { waitUntil: 'domcontentloaded' });

  const newHeroFrames = [];
  for (let i = 0; i < 45; i++) {
    const buf = await heroPage.screenshot({ type: 'jpeg', quality: 75 });
    newHeroFrames.push(buf.toString('base64'));
    await heroPage.waitForTimeout(66);
  }

  // Verificar estado final do Hero apos 3s (tudo visivel, opacity 1, scale ~1)
  const heroSettled = await heroPage.evaluate(() => {
    const h1 = document.querySelector('h1');
    const lines = [...document.querySelectorAll('.hero-line')];
    const card = document.querySelector('.hero-card-zoom');
    const h1Opacity = h1 ? getComputedStyle(h1).opacity : '0';
    const cardMatrix = card ? getComputedStyle(card).transform : 'none';
    const allVisible = lines.every((el) => getComputedStyle(el).opacity === '1' && el.getBoundingClientRect().height > 10);
    return { h1Opacity, cardMatrix, allVisible, linesCount: lines.length };
  });
  record(
    'A01-Hero-Entrada',
    'Navbar 1.5s y:100->0 scale:0.5->1 · H1 linhas 1.0s delay 0.5s · Card zoom 1.2s scale:1.3->1 delay 0.3s · Slide crossfade 1s/2s',
    'Navbar 900ms scale 0.92->1 · H1 3 linhas 950ms stagger 90ms (opacity:1 SSR) · Card zoom 1200ms scale 1.24->1 + crossfade 1000ms/2600ms',
    heroSettled.h1Opacity === '1' && heroSettled.allVisible && heroSettled.linesCount >= 5,
    `h1Opacity=${heroSettled.h1Opacity}, lines=${heroSettled.linesCount}, matrix=${heroSettled.cardMatrix}, sheet=06-qa/hero-contact-sheet-15fps.png`
  );
  await heroPage.close();

  // Montar contact sheet 15fps comparando 9 instantes-chave (0.0s, 0.2s, 0.4s, 0.67s, 1.0s, 1.33s, 1.8s, 2.33s, 2.93s)
  const sampleIdxs = [0, 3, 6, 10, 15, 20, 27, 35, 44];
  const pairsHtml = sampleIdxs
    .map((idx) => {
      const refNum = Math.min(90, idx * 2 + 1);
      const refPath = path.join(REF_FRAMES_DIR, `f_${String(refNum).padStart(4, '0')}.png`);
      const refB64 = fs.existsSync(refPath) ? fs.readFileSync(refPath).toString('base64') : '';
      const tSec = (idx / 15).toFixed(2);
      return `
        <div style="border:1px solid #333;padding:6px;background:#181512">
          <div style="font-size:11px;color:#d6b88c;margin-bottom:4px">t = ${tSec}s (frame ${idx + 1}/45 @ 15fps)</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
            <div><div style="font-size:10px;color:#aaa">REF (Estudo)</div><img src="data:image/png;base64,${refB64}" style="width:100%;height:140px;object-fit:contain;background:#000"/></div>
            <div><div style="font-size:10px;color:#aaa">NOVO (1440x900)</div><img src="data:image/jpeg;base64,${newHeroFrames[idx]}" style="width:100%;height:140px;object-fit:contain;background:#000"/></div>
          </div>
        </div>
      `;
    })
    .join('');

  const sheetPage = await browser.newPage({ viewport: { width: 1560, height: 640 } });
  await sheetPage.setContent(`
    <body style="margin:0;padding:12px;background:#0f0d0b;color:#fff;font-family:sans-serif;box-sizing:border-box">
      <div style="font-size:14px;font-weight:600;margin-bottom:10px">HERO 15fps Contact Sheet (Primeiros 3 segundos) — Referência × Site Novo</div>
      <div style="display:grid;grid-template-columns:repeat(3, 1fr);gap:10px">${pairsHtml}</div>
    </body>
  `);
  await sheetPage.screenshot({ path: path.join(QA_DIR, 'hero-contact-sheet-15fps.png') });
  await sheetPage.close();

  // 2. Suite de movimento em 1440, 1024, 768 e 390 + Scroll rapido, volta, resize, reload no meio e navegacao
  for (const vp of [
    { name: '1440', w: 1440, h: 900 },
    { name: '1024', w: 1024, h: 768 },
    { name: '768', w: 768, h: 1024 },
    { name: '390', w: 390, h: 844 },
  ]) {
    const page = await browser.newPage({ viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: 1 });
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    // Trigger scroll passo a passo + verificacao das secoes
    const docH = await page.evaluate(() => document.body.scrollHeight);

    // S02 Showcase & Marquee (medicao antes do pin e apos scrub completo em desktop e mobile)
    await page.evaluate(() => {
      const el = document.querySelector('#showcase');
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 60;
        window.scrollTo(0, Math.max(0, y));
      }
    });
    await page.waitForTimeout(900);
    const s02Initial = await page.evaluate(() => {
      const f = document.querySelector('#showcase [data-showcase-frame]');
      if (!f) return { w: 0, h: 0, r: '' };
      const rect = f.getBoundingClientRect();
      return { w: Math.round(rect.width), h: Math.round(rect.height), r: getComputedStyle(f).borderRadius };
    });

    await page.evaluate(() => {
      const el = document.querySelector('#showcase');
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY + Math.round(window.innerHeight * 1.05);
        window.scrollTo(0, y);
      }
    });
    await page.waitForTimeout(1150);
    const s02 = await page.evaluate(() => {
      const m = document.querySelector('#showcase .marquee-track');
      const f = document.querySelector('#showcase [data-showcase-frame]');
      const v = document.querySelector('#showcase video');
      const anim = m ? getComputedStyle(m).animationName : '';
      const rect = f ? f.getBoundingClientRect() : null;
      return {
        anim,
        expandedW: rect ? Math.round(rect.width) : 0,
        expandedH: rect ? Math.round(rect.height) : 0,
        expandedRadius: f ? getComputedStyle(f).borderRadius : '',
        hasVideo: Boolean(v),
        videoSrc: v ? v.currentSrc || v.getAttribute('src') || '' : '',
        readyState: v ? v.readyState : 0,
        videoWidth: v ? v.videoWidth : 0,
        videoHeight: v ? v.videoHeight : 0,
      };
    });

    // S03 Portfolio + Filtros
    await page.locator('#acomodacoes').scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.getByRole('tab', { name: 'Hotel e Bangalôs' }).click();
    await page.waitForTimeout(150);
    const hotelCount = await page.locator('#acomodacoes article').count();
    await page.getByRole('tab', { name: 'Todos os espaços' }).click();
    await page.waitForTimeout(150);
    const allCount = await page.locator('#acomodacoes article').count();

    // S04 Counters (aguardar 2.3s para concluir rollup de 2.1s)
    const statsSec = page.locator('section[aria-label*="Números reais"]');
    await statsSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(2400);
    const statsVals = await statsSec.locator('.counter-num').allTextContents();

    // S05 Pills expansao
    const pillsSec = page.locator('section[aria-label*="Formas de viver"]');
    await pillsSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await pillsSec.getByRole('button', { name: /Casais e SPA/i }).click();
    await page.waitForTimeout(350);
    const pillPanelOpen = await pillsSec.locator('.faq-panel[data-open="true"]').count();

    // S06 Venn
    await page.locator('#essencia').scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    await page.evaluate(() => window.scrollBy(0, 500));
    await page.waitForTimeout(350);
    const vennVisible = await page.locator('#essencia button').isVisible();

    // S08 Mosaico overlap check
    const mosaicSec = page.locator('section[aria-label*="Galeria de paisagens"]');
    await mosaicSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const mosaicCheck = await page.evaluate(() => {
      const h = document.querySelector('section[aria-label*="Galeria de paisagens"] h2');
      const g = document.querySelector('.mosaic-grid');
      if (!h || !g) return { ok: false };
      return { ok: h.getBoundingClientRect().bottom <= g.getBoundingClientRect().top + 2, gap: Math.round(g.getBoundingClientRect().top - h.getBoundingClientRect().bottom) };
    });

    // S09 FAQ Accordion
    const faqSec = page.locator('#faq');
    await faqSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await faqSec.locator('button').nth(2).click();
    await page.waitForTimeout(300);
    const faqOpenCount = await faqSec.locator('.faq-panel[data-open="true"]').count();

    // Scroll rapido (flick) ate o fim e volta ao topo
    await page.evaluate((h) => window.scrollTo(0, h), docH);
    await page.waitForTimeout(300);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);
    const backTopScale = await page.evaluate(() => {
      const wrap = document.querySelector('#topo > div');
      const heroRect = document.querySelector('#topo')?.getBoundingClientRect();
      return { transform: wrap ? getComputedStyle(wrap).transform : '', top: heroRect ? Math.round(heroRect.top) : 999 };
    });

    if (vp.name === '1440') {
      const s02VideoOk = s02.hasVideo && (s02.videoSrc.includes('showcase-desktop.mp4') || s02.videoSrc.includes('showcase-mobile.mp4')) && s02.readyState >= 2 && s02.videoWidth > 0;
      const s02ExpandOk = s02Initial.w > 0 && s02Initial.w < 700 && s02.expandedW >= 1400;
      record(
        'A02-Showcase-ExpandPin',
        'pop-in 0.8s · 40%x35% (r=30px) -> 100%x100% (r=0) pin+scrub · marquee ~150px/s',
        'pop-in 0.8s · width/height 40%x35%->100% pin+scrub · marquee 16s sobre video MP4 faststart',
        s02.anim === 'itamambuca-marquee' && s02VideoOk && s02ExpandOk,
        `w=${s02Initial.w}->${s02.expandedW}px, r=${s02Initial.r}->${s02.expandedRadius}, marquee=${s02.anim}, video=${s02.videoWidth}x${s02.videoHeight} ready=${s02.readyState}`
      );
      record('A03-Portfolio-Filtros', 'Cards scale 0.9->1 + filtro limpo', 'ScrollTrigger clearProps + filtros sem trava', hotelCount === 4 && allCount === 6, `hotelCards+mapa=${hotelCount}, todos+mapa=${allCount}`);
      record('A06-Counters-Rollup', '2.1s power3.out (100.000 m2, 3.038, 76)', 'IntersectionObserver + rAF 2.1s execucao unica', statsVals.join('|') === '100.000 m²|3.038|76', `valores=${statsVals.join(' / ')}`);
      record('A07-Pills-Expansiveis', 'Stagger 100ms + expansao sem corte', 'useDesktopGsap clearProps + grid-template-rows 220ms', pillPanelOpen === 1, `paineisAbertos=${pillPanelOpen}`);
      record('A09-Venn-PinScrub', '3 circulos 536px convergindo ao centro', 'Timeline pin+scrub invalidateOnRefresh', vennVisible, `ctaCentroVisivel=${vennVisible}`);
      record('A11-Mosaico-Parallax', '5 cols parallax sem sobrepor texto', 'scrub -26px/-44px + overflow-hidden', mosaicCheck.ok, `gapTituloGrid=${mosaicCheck.gap}px`);
      record('A12-FAQ-Accordion', 'height 0.2s + icone 0.3s', 'CSS Grid 220ms + rotate 45deg 300ms', faqOpenCount === 1, `faqAberto=${faqOpenCount}`);
      record('A00-Hero-Saida-Volta', 'scale 1->0.9, radius 0->30px ao rolar', 'scrub scale 1->0.94, volta limpa ao topo', backTopScale.top >= -2 && backTopScale.top <= 2, `topNoTopo=${backTopScale.top}px`);
    } else {
      const mobileExpandOk = vp.name !== '390' || (s02Initial.w > 0 && s02Initial.w < 340 && s02.expandedW >= 380);
      record(
        `Viewport-${vp.name}`,
        'Sem quebras/travamentos no viewport (mobile com expansao S02)',
        'Layout + animacoes responsivas OK',
        statsVals.join('|') === '100.000 m²|3.038|76' && mosaicCheck.ok && faqOpenCount === 1 && mobileExpandOk,
        `s02W=${s02Initial.w}->${s02.expandedW}px, counters=${statsVals.join('/')}, gapMosaico=${mosaicCheck.gap}px`
      );
    }

    await page.close();
  }

  // 3. Reload no meio da pagina + Resize + Navegacao de rotas (/ -> /acomodacoes -> /)
  const edgePage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const edgeErrors = [];
  edgePage.on('pageerror', (e) => edgeErrors.push(e.message));
  await edgePage.goto(BASE_URL, { waitUntil: 'networkidle' });
  await edgePage.evaluate(() => window.scrollTo(0, 4200));
  await edgePage.waitForTimeout(300);
  await edgePage.reload({ waitUntil: 'networkidle' });
  await edgePage.waitForTimeout(500);
  await edgePage.setViewportSize({ width: 390, height: 844 });
  await edgePage.waitForTimeout(300);
  await edgePage.setViewportSize({ width: 1440, height: 900 });
  await edgePage.waitForTimeout(300);
  await edgePage.locator('footer a[href="/acomodacoes"]').click();
  await edgePage.waitForURL('**/acomodacoes');
  await edgePage.locator('header a[href="/"]').click();
  await edgePage.waitForURL(`${BASE_URL}/`);
  await edgePage.waitForTimeout(600);
  const afterNavH1 = await edgePage.evaluate(() => getComputedStyle(document.querySelector('h1')).opacity);
  record('CicloVida-Reload-Resize-Rotas', 'Sem erros ou duplicacao em reload/resize/rotas', 'useDesktopGsap cleanup + ScrollTrigger.refresh()', edgeErrors.length === 0 && afterNavH1 === '1', `erros=${edgeErrors.length}, h1OpacityPosNav=${afterNavH1}`);
  await edgePage.close();

  // 4. Reduced Motion
  const rmCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const rmPage = await rmCtx.newPage();
  await rmPage.goto(BASE_URL, { waitUntil: 'networkidle' });
  await rmPage.waitForTimeout(300);
  const rmCheck = await rmPage.evaluate(() => {
    const h1 = document.querySelector('h1');
    const marquee = document.querySelector('.marquee-track');
    const counters = [...document.querySelectorAll('.counter-num')].map((n) => n.textContent?.trim()).join('|');
    return {
      h1Opacity: h1 ? getComputedStyle(h1).opacity : '0',
      marqueeAnim: marquee ? getComputedStyle(marquee).animationName : '',
      counters,
    };
  });
  record('Reduced-Motion', 'Sem travamento, H1 visivel, marquee parado, valores finais', 'Media query prefers-reduced-motion respeitada', rmCheck.h1Opacity === '1' && rmCheck.marqueeAnim === 'none' && rmCheck.counters === '100.000 m²|3.038|76', `h1=${rmCheck.h1Opacity}, marquee=${rmCheck.marqueeAnim}, counters=${rmCheck.counters.replace(/\|/g, ' / ')}`);
  await rmCtx.close();
} finally {
  await browser.close();
  try { srv.kill(); } catch {}
}

const rowsMd = results
  .map((r) => `| \`${r.id}\` | ${r.measured} | ${r.implemented} | **${r.status}** | \`${r.proof}\` |`)
  .join('\n');

const md = `# Relatório Automatizado de Animações (Playwright) — Itamambuca Eco Resort

**Data:** ${new Date().toISOString()}  
**Viewports testados:** \`1440×900\`, \`1024×768\`, \`768×1024\`, \`390×844\`  
**Cenários extras:** 15fps nos 3 primeiros segundos do Hero, \`prefers-reduced-motion: reduce\`, flick/scroll rápido, volta ao topo, reload no meio da página, resize dinâmico e navegação entre rotas (\`/\` → \`/acomodacoes\` → \`/\`).

| Animação / Cenário | Valor Medido (Referência de Estudo) | Valor Implementado | Resultado | Prova |
| :--- | :--- | :--- | :---: | :--- |
${rowsMd}

**Contact sheet 15fps do Hero:** \`06-qa/hero-contact-sheet-15fps.png\`
`;

fs.writeFileSync(path.join(QA_DIR, 'ANIMACOES-TESTE.md'), md, 'utf8');
const failed = results.filter((r) => r.status !== 'OK');
console.log('RESUMO ANIMACOES:', { total: results.length, ok: results.length - failed.length, failed: failed.length });
if (failed.length > 0) process.exit(1);
