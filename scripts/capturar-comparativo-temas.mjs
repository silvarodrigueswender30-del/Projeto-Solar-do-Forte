import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { chromium } from "file:///C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-eliiy-zita-pedro/05-motion/anuncio-v2/motion-engine/node_modules/playwright-core/index.mjs";

const require = createRequire(import.meta.url);
const sharp = require("sharp");
const axeCore = require("axe-core");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_DIR = path.resolve(__dirname, "..");
const PROJ_DIR = path.resolve(SITE_DIR, "..");
const PALETAS_DIR = path.join(PROJ_DIR, "03-design", "paletas-geradas");
const OUT_DIR = path.join(PALETAS_DIR, "comparativos-site");
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const BASE_URL = process.env.BASE_URL || "http://127.0.0.1:3000";

fs.mkdirSync(OUT_DIR, { recursive: true });

async function waitForPreloader(page) {
  await page.waitForTimeout(1600);
  await page.evaluate(() => {
    const pre = document.querySelector("[data-preloader]");
    if (pre) pre.setAttribute("style", "display:none");
  });
}

async function stitchThree(paths, destPath, widthEach) {
  const metas = await Promise.all(paths.map((p) => sharp(p).metadata()));
  const targetH = Math.max(...metas.map((m) => m.height || 600));
  const gap = 16;
  const headerH = 44;
  const totalW = widthEach * 3 + gap * 2;
  const totalH = targetH + headerH;

  const labels = ["TEMA 1 — Marfim &amp; Bronze (Padrao)", "TEMA 2 — Azul-Tinta &amp; Champanhe", "TEMA 3 — Pedra &amp; Organico Profundo"];
  const labelSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${totalW}" height="${headerH}">
      <rect width="${totalW}" height="${headerH}" fill="#17130F" />
      ${labels
        .map((txt, i) => {
          const x = i * (widthEach + gap) + 14;
          return `<text x="${x}" y="27" fill="#FAF7F0" font-family="sans-serif" font-size="14" font-weight="600">${txt}</text>`;
        })
        .join("")}
    </svg>`;

  const composites = [
    { input: Buffer.from(labelSvg), top: 0, left: 0 },
  ];
  for (let i = 0; i < 3; i++) {
    const resizedBuf = await sharp(paths[i])
      .resize({ width: widthEach, height: targetH, fit: "contain", background: "#E5E0D8" })
      .toBuffer();
    composites.push({ input: resizedBuf, top: headerH, left: i * (widthEach + gap) });
  }

  await sharp({
    create: {
      width: totalW,
      height: totalH,
      channels: 4,
      background: "#17130F",
    },
  })
    .composite(composites)
    .png({ compressionLevel: 8 })
    .toFile(destPath);
}

async function run() {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error(`Servidor indisponivel em ${BASE_URL}`);

  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-gpu-sandbox"],
  });

  const qaSummary = { themes: {}, beforeAfterPath: "" };

  try {
    // 1. Capturar ANTES x DEPOIS da prancha.html
    {
      const pranchaUrl = "file:///" + path.join(PALETAS_DIR, "prancha.html").replace(/\\/g, "/");
      const page = await browser.newPage({ viewport: { width: 1360, height: 900 } });
      await page.goto(pranchaUrl, { waitUntil: "load" });
      const el = page.locator("#domestication-compare");
      const outPath = path.join(OUT_DIR, "antes-vs-depois-domesticacao.png");
      await el.screenshot({ path: outPath });
      qaSummary.beforeAfterPath = outPath;
      await page.close();
    }

    const viewports = [
      { key: "1440", width: 1440, height: 900 },
      { key: "390", width: 390, height: 844 },
    ];
    const sections = ["hero", "acomodacoes", "mosaico", "rodape"];

    for (const vp of viewports) {
      for (const tema of ["1", "2", "3"]) {
        const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
        const consoleErrors = [];
        page.on("pageerror", (e) => consoleErrors.push(String(e)));
        page.on("console", (msg) => {
          if (msg.type() === "error") consoleErrors.push(msg.text());
        });

        await page.goto(`${BASE_URL}/?tema=${tema}`, { waitUntil: "networkidle" });
        await waitForPreloader(page);

        const attrTheme = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

        let axeViolations = [];
        if (vp.key === "1440") {
          await page.addScriptTag({ content: axeCore.source });
          const axeRes = await page.evaluate(async () => {
            return await window.axe.run(document, {
              runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] },
            });
          });
          axeViolations = axeRes.violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            nodes: v.nodes.length,
            help: v.help,
          }));
        }

        // Scroll e captura de cada dobra pedida
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(300);
        await page.screenshot({ path: path.join(OUT_DIR, `t${tema}-${vp.key}-hero.png`) });

        await page.locator("#acomodacoes").scrollIntoViewIfNeeded();
        await page.waitForTimeout(600);
        await page.screenshot({ path: path.join(OUT_DIR, `t${tema}-${vp.key}-acomodacoes.png`) });

        await page.locator('section[aria-label="Galeria de paisagens e espaços do resort"]').scrollIntoViewIfNeeded();
        await page.waitForTimeout(600);
        await page.screenshot({ path: path.join(OUT_DIR, `t${tema}-${vp.key}-mosaico.png`) });

        await page.locator("footer").scrollIntoViewIfNeeded();
        await page.waitForTimeout(500);
        await page.screenshot({ path: path.join(OUT_DIR, `t${tema}-${vp.key}-rodape.png`) });

        qaSummary.themes[`tema${tema}_${vp.key}`] = {
          dataThemeAttr: attrTheme,
          horizontalOverflow: overflow,
          consoleErrorsCount: consoleErrors.length,
          consoleErrors,
          axeViolationsCount: axeViolations.length,
          axeViolations,
        };
        await page.close();
      }

      // Monta pranchas lado a lado (Tema 1 | Tema 2 | Tema 3) por viewport e seção
      for (const sec of sections) {
        const inputs = ["1", "2", "3"].map((t) => path.join(OUT_DIR, `t${t}-${vp.key}-${sec}.png`));
        const outComposite = path.join(OUT_DIR, `lado-a-lado-${vp.key}-${sec}.png`);
        const widthEach = vp.key === "1440" ? 640 : 390;
        await stitchThree(inputs, outComposite, widthEach);
      }
    }

    fs.writeFileSync(path.join(OUT_DIR, "qa-temas.json"), JSON.stringify(qaSummary, null, 2), "utf8");
    console.log("Comparativos e QA concluídos:", OUT_DIR);
    console.log(JSON.stringify(qaSummary, null, 2));
  } finally {
    await browser.close();
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
