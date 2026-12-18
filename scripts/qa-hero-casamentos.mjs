import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import { chromium } from 'file:///C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-eliiy-zita-pedro/05-motion/anuncio-v2/motion-engine/node_modules/playwright-core/index.mjs';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_DIR = path.resolve(__dirname, '..');
const PROJ_DIR = path.resolve(SITE_DIR, '..');
const QA_HERO_DIR = path.join(PROJ_DIR, '06-qa', 'casamentos-hero');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

function getArg(name, fallback) {
  const idx = process.argv.indexOf(name);
  if (idx !== -1 && process.argv[idx + 1]) return process.argv[idx + 1];
  return fallback;
}

const phase = getArg('--phase', 'before'); // 'before' | 'after'
const baseUrl = getArg('--base-url', 'http://127.0.0.1:3000');
const PHASE_DIR = path.join(QA_HERO_DIR, phase === 'after' ? 'depois' : 'antes');
const COMP_DIR = path.join(QA_HERO_DIR, 'comparativos');

fs.mkdirSync(PHASE_DIR, { recursive: true });
fs.mkdirSync(COMP_DIR, { recursive: true });

const VIEWPORTS = [
  { name: '1920x1080', width: 1920, height: 1080 },
  { name: '1440x900', width: 1440, height: 900 },
  { name: '1366x768', width: 1366, height: 768 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '390x844', width: 390, height: 844 },
];

const TIMESTAMPS = [0, 12, 24];

const axeSource = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

async function waitVideoReadyAndSeek(page, targetSeconds) {
  await page.evaluate(async (sec) => {
    let vid = document.querySelector('section[aria-label*="Casamentos"] video');
    if (!vid) {
      const deadline = Date.now() + 4000;
      while (!vid && Date.now() < deadline) {
        await new Promise((r) => setTimeout(r, 100));
        vid = document.querySelector('section[aria-label*="Casamentos"] video');
      }
    }
    if (!vid) return { hasVideo: false };
    if (vid.readyState < 2) {
      await new Promise((resolve) => {
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          resolve();
        };
        vid.addEventListener('loadeddata', finish, { once: true });
        vid.addEventListener('canplay', finish, { once: true });
        setTimeout(finish, 8000);
      });
    }
    vid.pause();
    if (Math.abs((vid.currentTime || 0) - sec) > 0.08) {
      await new Promise((resolve) => {
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          resolve();
        };
        vid.addEventListener('seeked', finish, { once: true });
        vid.currentTime = sec;
        setTimeout(finish, 4000);
      });
    }
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    return { hasVideo: true, currentTime: vid.currentTime, readyState: vid.readyState };
  }, targetSeconds);
  await page.waitForTimeout(150);
}

async function run() {
  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu-sandbox'],
  });

  const report = {
    phase,
    baseUrl,
    date: new Date().toISOString(),
    viewports: {},
    consoleErrors: [],
    pageErrors: [],
    themes: {},
    reducedMotion: null,
    saveData: null,
    mobileHydration: null,
    mobileDrawer: {},
    tracking: null,
  };

  try {
    for (const vp of VIEWPORTS) {
      const ctx = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: 1,
      });
      const page = await ctx.newPage();
      const vpConsoleErrors = [];
      const vpPageErrors = [];
      page.on('console', (m) => {
        if (m.type() === 'error') {
          const txt = `${vp.name}: ${m.text()}`;
          vpConsoleErrors.push(txt);
          report.consoleErrors.push(txt);
        }
      });
      page.on('pageerror', (e) => {
        const txt = `${vp.name}: ${e.message}`;
        vpPageErrors.push(txt);
        report.pageErrors.push(txt);
      });

      await page.goto(`${baseUrl}/casamentos-e-eventos`, { waitUntil: 'load', timeout: 45000 });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(500);

      const metrics = await page.evaluate(() => {
        const header = document.querySelector('header');
        const hero = document.querySelector('section[aria-label*="Casamentos"]');
        const breadcrumb = hero?.querySelector('nav[aria-label="Breadcrumb"]');
        const h1 = hero?.querySelector('h1');
        const eyebrow = hero?.querySelector('h1')?.previousElementSibling;
        const subtitle = hero?.querySelector('h1')?.nextElementSibling;
        const dl = hero?.querySelector('dl');
        const dds = dl ? [...dl.querySelectorAll('dd')] : [];
        const dts = dl ? [...dl.querySelectorAll('dt')] : [];

        const headerRect = header?.getBoundingClientRect();
        const heroRect = hero?.getBoundingClientRect();
        const h1Style = h1 ? getComputedStyle(h1) : null;
        const subStyle = subtitle ? getComputedStyle(subtitle) : null;
        const eyeStyle = eyebrow ? getComputedStyle(eyebrow) : null;
        const bcStyle = breadcrumb ? getComputedStyle(breadcrumb) : null;

        const ddLines = dds.map((dd) => {
          const r = dd.getBoundingClientRect();
          const lh = parseFloat(getComputedStyle(dd).lineHeight) || 24;
          return { text: dd.textContent?.trim(), lines: Math.round(r.height / lh), height: Math.round(r.height) };
        });

        const pauseBtn = hero?.querySelector('button[aria-label*="vídeo"]');
        const pauseRect = pauseBtn?.getBoundingClientRect();

        return {
          overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
          viewportHeight: window.innerHeight,
          headerHeight: headerRect ? Math.round(headerRect.height) : null,
          heroTop: heroRect ? Math.round(heroRect.top) : null,
          heroHeight: heroRect ? Math.round(heroRect.height) : null,
          heroBottom: heroRect ? Math.round(heroRect.bottom) : null,
          lightGapPx: heroRect ? Math.max(0, Math.round(window.innerHeight - heroRect.bottom)) : null,
          h1Font: h1Style ? { size: h1Style.fontSize, lineHeight: h1Style.lineHeight, letterSpacing: h1Style.letterSpacing, wordSpacing: h1Style.wordSpacing, weight: h1Style.fontWeight } : null,
          subFont: subStyle ? { size: subStyle.fontSize, lineHeight: subStyle.lineHeight, weight: subStyle.fontWeight } : null,
          eyebrowFont: eyeStyle ? { size: eyeStyle.fontSize, letterSpacing: eyeStyle.letterSpacing, weight: eyeStyle.fontWeight } : null,
          breadcrumbSize: bcStyle?.fontSize || null,
          ddLines,
          dtFontSize: dts[0] ? getComputedStyle(dts[0]).fontSize : null,
          pauseBtnRect: pauseRect ? { w: Math.round(pauseRect.width), h: Math.round(pauseRect.height) } : null,
        };
      });

      await page.addScriptTag({ content: axeSource });
      const axeRes = await page.evaluate(async () => {
        // @ts-ignore
        return await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] });
      });
      const axeViolations = axeRes.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        count: v.nodes.length,
        help: v.help,
      }));

      for (const sec of TIMESTAMPS) {
        await waitVideoReadyAndSeek(page, sec);
        const fname = `${vp.name}-t${sec}s.png`;
        await page.screenshot({ path: path.join(PHASE_DIR, fname) });
      }

      if (phase === 'after' && vp.name === '1440x900') {
        await waitVideoReadyAndSeek(page, 6);
        await page.screenshot({ path: path.join(PHASE_DIR, '1440x900-t6s-pergolado.png') });
        const domBoxes = await page.evaluate(() => {
          const hero = document.querySelector('section[aria-label*="Casamentos"]');
          if (!hero) return null;
          const hr = hero.getBoundingClientRect();
          const box = (el, textOpacity, minRatio, label) => {
            if (!el) return null;
            const r = el.getBoundingClientRect();
            return {
              x0: Math.round(r.left - hr.left),
              y0: Math.round(r.top - hr.top),
              x1: Math.round(r.right - hr.left),
              y1: Math.round(r.bottom - hr.top),
              textOpacity,
              minRatio,
              label,
            };
          };
          const bc = hero.querySelector('nav[aria-label="Breadcrumb"]');
          const h1 = hero.querySelector('h1');
          const eye = h1?.previousElementSibling;
          const sub = h1?.nextElementSibling;
          const photosLink = hero.querySelector('a[href="#galeria-casamentos"]');
          const dts = [...hero.querySelectorAll('dl dt')];
          const dds = [...hero.querySelectorAll('dl dd')];
          return {
            breadcrumb: box(bc, 0.70, 4.5, 'Breadcrumb (13px, 70%)'),
            eyebrow: box(eye, 1.0, 4.5, 'Eyebrow (13px, 100%)'),
            h1: box(h1, 1.0, 3.0, 'H1 (62px, 100%)'),
            subtitulo: box(sub, 0.92, 4.5, 'Subtítulo (18px, 92%)'),
            botoesLink: box(photosLink, 1.0, 4.5, 'Link Ver fotos (15px, 100%)'),
            metrica1_dt: box(dts[0], 0.75, 4.5, 'Métrica 1 rótulo (13px, 75%)'),
            metrica1_dd: box(dds[0], 1.0, 4.5, 'Métrica 1 valor (22px, 100%)'),
            metrica2_dt: box(dts[1], 0.75, 4.5, 'Métrica 2 rótulo (13px, 75%)'),
            metrica2_dd: box(dds[1], 1.0, 4.5, 'Métrica 2 valor (22px, 100%)'),
            metrica3_dt: box(dts[2], 0.75, 4.5, 'Métrica 3 rótulo (13px, 75%)'),
            metrica3_dd: box(dds[2], 1.0, 4.5, 'Métrica 3 valor (22px, 100%)'),
            metrica4_dt: box(dts[3], 0.75, 4.5, 'Métrica 4 rótulo (13px, 75%)'),
            metrica4_dd: box(dds[3], 1.0, 4.5, 'Métrica 4 valor (22px, 100%)'),
          };
        });
        if (domBoxes) {
          fs.writeFileSync(path.join(QA_HERO_DIR, 'dom-boxes-1440.json'), JSON.stringify(domBoxes, null, 2), 'utf8');
        }
      }

      report.viewports[vp.name] = {
        ...metrics,
        axeViolationsCount: axeViolations.length,
        axeViolations,
        consoleErrorsCount: vpConsoleErrors.length + vpPageErrors.length,
      };
      await ctx.close();
    }

    if (phase === 'after') {
      // 1. Themes 1 & 3 parity
      for (const tema of ['1', '3']) {
        report.themes[tema] = {};
        for (const vp of [
          { name: '1440x900', width: 1440, height: 900 },
          { name: '390x844', width: 390, height: 844 },
        ]) {
          const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
          const page = await ctx.newPage();
          await page.goto(`${baseUrl}/casamentos-e-eventos?tema=${tema}`, { waitUntil: 'load', timeout: 45000 });
          await page.evaluate(() => document.fonts.ready);
          await waitVideoReadyAndSeek(page, 12);
          await page.addScriptTag({ content: axeSource });
          const axeRes = await page.evaluate(async () => {
            // @ts-ignore
            return await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] });
          });
          const fname = `tema${tema}-${vp.name}.png`;
          await page.screenshot({ path: path.join(PHASE_DIR, fname) });
          report.themes[tema][vp.name] = {
            axeCount: axeRes.violations.length,
            axeViolations: axeRes.violations.map((v) => ({ id: v.id, impact: v.impact, count: v.nodes.length })),
          };
          await ctx.close();
        }
      }

      // 2. prefers-reduced-motion: reduce
      {
        const ctx = await browser.newContext({
          viewport: { width: 1440, height: 900 },
          reducedMotion: 'reduce',
        });
        const page = await ctx.newPage();
        await page.goto(`${baseUrl}/casamentos-e-eventos`, { waitUntil: 'load', timeout: 45000 });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(500);
        report.reducedMotion = await page.evaluate(() => {
          const hero = document.querySelector('section[aria-label*="Casamentos"]');
          const videoCount = hero?.querySelectorAll('video').length ?? -1;
          const img = hero?.querySelector('img');
          return {
            videoCount,
            posterComplete: Boolean(img && img.complete && img.naturalWidth > 0),
          };
        });
        await page.screenshot({ path: path.join(PHASE_DIR, 'reduced-motion-1440x900.png') });
        await ctx.close();
      }

      // 3. Save-Data / slow-2g network connection
      {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        await ctx.addInitScript(() => {
          try {
            Object.defineProperty(navigator, 'connection', {
              configurable: true,
              value: { saveData: true, effectiveType: '2g' },
            });
          } catch {}
        });
        const page = await ctx.newPage();
        await page.goto(`${baseUrl}/casamentos-e-eventos`, { waitUntil: 'load', timeout: 45000 });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(500);
        report.saveData = await page.evaluate(() => {
          const hero = document.querySelector('section[aria-label*="Casamentos"]');
          const videoCount = hero?.querySelectorAll('video').length ?? -1;
          const img = hero?.querySelector('img');
          return {
            videoCount,
            posterComplete: Boolean(img && img.complete && img.naturalWidth > 0),
          };
        });
        await ctx.close();
      }

      // 4. Mobile hydration: desktop.mp4 must NEVER be requested on 390x844
      {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
        const page = await ctx.newPage();
        const videoRequests = [];
        page.on('request', (req) => {
          if (req.url().includes('.mp4')) videoRequests.push(req.url());
        });
        await page.goto(`${baseUrl}/casamentos-e-eventos`, { waitUntil: 'load', timeout: 45000 });
        await page.waitForTimeout(2600);
        const activeSrc = await page.evaluate(() => {
          const v = document.querySelector('section[aria-label*="Casamentos"] video');
          return v?.getAttribute('src') || null;
        });
        report.mobileHydration = {
          videoRequests,
          requestedDesktopMp4: videoRequests.some((u) => u.includes('casamento-hero-desktop.mp4')),
          requestedMobileMp4: videoRequests.some((u) => u.includes('casamento-hero-mobile.mp4')),
          activeSrc,
        };
        await ctx.close();
      }

      // 5. Mobile drawer focus trap + ESC close + Home nav links (390x844 & 768x1024)
      for (const vp of [
        { name: '390x844', width: 390, height: 844 },
        { name: '768x1024', width: 768, height: 1024 },
      ]) {
        const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
        const page = await ctx.newPage();
        await page.goto(`${baseUrl}/casamentos-e-eventos`, { waitUntil: 'load', timeout: 45000 });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(400);

        const menuBtn = page.locator('header button[aria-label="Abrir menu de navegação"]');
        const btnBox = await menuBtn.boundingBox();
        await menuBtn.click();
        await page.waitForTimeout(250);

        const drawer = page.locator('[role="dialog"][aria-label="Menu de navegação"]');
        const drawerVisible = await drawer.isVisible();
        const navCount = await drawer.locator('ul a').count();

        // Tab through more items than focusable count to confirm focus never leaves dialog
        let escapedFocus = false;
        for (let i = 0; i < 16; i++) {
          await page.keyboard.press('Tab');
          const inside = await page.evaluate(() => {
            const dlg = document.querySelector('[role="dialog"][aria-label="Menu de navegação"]');
            return Boolean(dlg && dlg.contains(document.activeElement));
          });
          if (!inside) escapedFocus = true;
        }
        // Shift+Tab back once
        await page.keyboard.press('Shift+Tab');
        const insideReverse = await page.evaluate(() => {
          const dlg = document.querySelector('[role="dialog"][aria-label="Menu de navegação"]');
          return Boolean(dlg && dlg.contains(document.activeElement));
        });

        await page.screenshot({ path: path.join(PHASE_DIR, `drawer-${vp.name}.png`) });
        await page.keyboard.press('Escape');
        await page.waitForTimeout(200);
        const closedAfterEsc = !(await drawer.isVisible());
        const focusReturnedToBtn = await page.evaluate(() => {
          const b = document.querySelector('header button[aria-label="Abrir menu de navegação"]');
          return document.activeElement === b;
        });

        report.mobileDrawer[vp.name] = {
          btnSize: btnBox ? { w: Math.round(btnBox.width), h: Math.round(btnBox.height) } : null,
          drawerVisible,
          navLinksCount: navCount,
          focusTrappedForward: !escapedFocus,
          focusTrappedReverse: insideReverse,
          closedAfterEsc,
          focusReturnedToBtn,
        };
        await ctx.close();
      }

      // 6. Tracking orcamento_click on wedding_hero & wedding_header
      {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await ctx.newPage();
        await page.goto(`${baseUrl}/casamentos-e-eventos`, { waitUntil: 'load', timeout: 45000 });
        await page.waitForTimeout(400);
        await page.locator('section[aria-label*="Casamentos"] a[href="#orcamento"]').click();
        await page.waitForTimeout(150);
        await page.locator('header a[href="#orcamento"]').click();
        await page.waitForTimeout(150);
        const dataLayer = await page.evaluate(() => window.dataLayer || []);
        report.tracking = {
          events: dataLayer,
          hasHeroOrcamentoClick: dataLayer.some(
            (e) => e.event === 'orcamento_click' && e.source_section === 'wedding_hero'
          ),
          hasHeaderOrcamentoClick: dataLayer.some(
            (e) => e.event === 'orcamento_click' && e.source_section === 'wedding_header'
          ),
        };
        await ctx.close();
      }

      // 7. Side-by-side ANTES x DEPOIS comparison grids
      const ANTES_DIR = path.join(QA_HERO_DIR, 'antes');
      if (fs.existsSync(ANTES_DIR)) {
        // 1440x900 across 0s, 12s, 24s
        const rows1440 = TIMESTAMPS.map((t) => {
          const f = `1440x900-t${t}s.png`;
          const aPath = path.join(ANTES_DIR, f);
          const dPath = path.join(PHASE_DIR, f);
          if (!fs.existsSync(aPath) || !fs.existsSync(dPath)) return '';
          const aB64 = fs.readFileSync(aPath).toString('base64');
          const dB64 = fs.readFileSync(dPath).toString('base64');
          return `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">
              <div>
                <div style="font-size:13px;font-weight:600;margin-bottom:6px;color:#e5e0d8">ANTES · 1440×900 · t=${t}s</div>
                <img src="data:image/png;base64,${aB64}" style="width:100%;height:auto;display:block;border:1px solid #333"/>
              </div>
              <div>
                <div style="font-size:13px;font-weight:600;margin-bottom:6px;color:#d9c896">DEPOIS · 1440×900 · t=${t}s</div>
                <img src="data:image/png;base64,${dB64}" style="width:100%;height:auto;display:block;border:1px solid #4d4530"/>
              </div>
            </div>
          `;
        }).join('');

        if (rows1440) {
          const p = await browser.newPage({ viewport: { width: 1600, height: 1620 } });
          await p.setContent(`<body style="margin:0;padding:16px;background:#0e1116;font-family:system-ui,sans-serif">${rows1440}</body>`);
          const h = await p.evaluate(() => document.body.scrollHeight);
          await p.setViewportSize({ width: 1600, height: h });
          await p.screenshot({ path: path.join(COMP_DIR, 'comp-1440x900-3momentos.png') });
          await p.close();
        }

        // All 5 viewports at t=12s
        const rowsVp = VIEWPORTS.map((vp) => {
          const f = `${vp.name}-t12s.png`;
          const aPath = path.join(ANTES_DIR, f);
          const dPath = path.join(PHASE_DIR, f);
          if (!fs.existsSync(aPath) || !fs.existsSync(dPath)) return '';
          const aB64 = fs.readFileSync(aPath).toString('base64');
          const dB64 = fs.readFileSync(dPath).toString('base64');
          const cellH = vp.width < 800 ? 440 : 320;
          return `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">
              <div>
                <div style="font-size:13px;font-weight:600;margin-bottom:6px;color:#e5e0d8">ANTES · ${vp.name} · t=12s</div>
                <img src="data:image/png;base64,${aB64}" style="width:100%;height:${cellH}px;object-fit:contain;background:#161a20;border:1px solid #333"/>
              </div>
              <div>
                <div style="font-size:13px;font-weight:600;margin-bottom:6px;color:#d9c896">DEPOIS · ${vp.name} · t=12s</div>
                <img src="data:image/png;base64,${dB64}" style="width:100%;height:${cellH}px;object-fit:contain;background:#161a20;border:1px solid #4d4530"/>
              </div>
            </div>
          `;
        }).join('');

        if (rowsVp) {
          const p = await browser.newPage({ viewport: { width: 1400, height: 1960 } });
          await p.setContent(`<body style="margin:0;padding:16px;background:#0e1116;font-family:system-ui,sans-serif">${rowsVp}</body>`);
          const h = await p.evaluate(() => document.body.scrollHeight);
          await p.setViewportSize({ width: 1400, height: h });
          await p.screenshot({ path: path.join(COMP_DIR, 'comp-todos-viewports-t12s.png') });
          await p.close();
        }
      }
    }
  } finally {
    await browser.close();
  }

  const outJson = path.join(QA_HERO_DIR, `report-${phase}.json`);
  fs.writeFileSync(outJson, JSON.stringify(report, null, 2), 'utf8');
  console.log(`QA Hero (${phase}) concluído:`, outJson);
  console.log('Summary viewports:', JSON.stringify(
    Object.fromEntries(
      Object.entries(report.viewports).map(([k, v]) => [
        k,
        {
          headerHeight: v.headerHeight,
          heroHeight: v.heroHeight,
          lightGapPx: v.lightGapPx,
          overflowX: v.overflowX,
          axe: v.axeViolationsCount,
          errors: v.consoleErrorsCount,
        },
      ])
    )
  ));
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
