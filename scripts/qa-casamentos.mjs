import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { chromium } from "file:///C:/Users/Teste/Downloads/MEGA-ESTRUTURA-AGENTE-SITE/PROJETOS/pousada-eliiy-zita-pedro/05-motion/anuncio-v2/motion-engine/node_modules/playwright-core/index.mjs";

const require = createRequire(import.meta.url);
const axeCore = require("axe-core");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_DIR = path.resolve(__dirname, "..");
const PROJ_DIR = path.resolve(SITE_DIR, "..");
const OUT_DIR = path.join(PROJ_DIR, "06-qa", "casamentos");
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const BASE_URL = process.env.BASE_URL || "http://127.0.0.1:3000";

fs.mkdirSync(OUT_DIR, { recursive: true });

async function inspectPage(page, url, dismissPreloader) {
  const errors = [];
  const warnings = [];
  const failedRequests = [];

  const onConsole = (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
    else if (msg.type() === "warning") warnings.push(msg.text());
  };
  const onPageError = (err) => errors.push(String(err));
  const onResponse = (res) => {
    if (res.status() >= 400) {
      failedRequests.push(`${res.status()} ${res.url()}`);
    }
  };

  page.on("console", onConsole);
  page.on("pageerror", onPageError);
  page.on("response", onResponse);

  await page.goto(url, { waitUntil: "load", timeout: 45000 });
  if (dismissPreloader) {
    await page.waitForTimeout(1600);
    await page.evaluate(() => {
      const pre = document.querySelector("[data-preloader]");
      if (pre) pre.setAttribute("style", "display:none");
    });
  } else {
    await page.waitForTimeout(1200);
  }

  await page.addScriptTag({ content: axeCore.source });
  const axeRes = await page.evaluate(async () => {
    return await window.axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] },
    });
  });

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );

  page.off("console", onConsole);
  page.off("pageerror", onPageError);
  page.off("response", onResponse);

  return {
    finalUrl: page.url(),
    overflow,
    errors,
    warningsCount: warnings.length,
    warnings: warnings.slice(0, 10),
    failedRequests,
    axeViolations: axeRes.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.length,
      help: v.help,
    })),
  };
}

async function main() {
  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-gpu-sandbox"],
  });

  const report = {};
  try {
    // 1. Desktop 1440x900
    {
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      report.home1440 = await inspectPage(page, `${BASE_URL}/`, true);
      await page
        .locator('section[aria-label="Casamentos pé na areia no Itamambuca Eco Resort"]')
        .scrollIntoViewIfNeeded();
      await page.waitForTimeout(2300);
      await page.screenshot({ path: path.join(OUT_DIR, "s04-home-1440.png") });

      // Testar redirect /casamentos -> /casamentos-e-eventos
      await page.goto(`${BASE_URL}/casamentos`, { waitUntil: "load", timeout: 45000 });
      report.casamentosRedirectUrl = page.url();

      report.casamentos1440 = await inspectPage(
        page,
        `${BASE_URL}/casamentos-e-eventos`,
        false
      );
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(800);
      report.heroVideoState = await page.evaluate(() => {
        const v = document.querySelector("video");
        return v
          ? {
              src: v.currentSrc || v.src,
              readyState: v.readyState,
              videoWidth: v.videoWidth,
              videoHeight: v.videoHeight,
              paused: v.paused,
            }
          : null;
      });
      await page.screenshot({ path: path.join(OUT_DIR, "casamentos-hero-1440.png") });

      await page.locator("#espaco-taioba").scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(OUT_DIR, "casamentos-taioba-1440.png") });

      await page.locator("#galeria-casamentos").scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);
      await page.screenshot({ path: path.join(OUT_DIR, "casamentos-galeria-1440.png") });

      // Testar troca de aba Recepção
      await page.getByRole("tab", { name: /Recepção dos convidados/i }).click();
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(OUT_DIR, "casamentos-galeria-recepcao-1440.png") });

      await page.locator("#orcamento").scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(OUT_DIR, "casamentos-orcamento-1440.png") });
      await page.close();
    }

    // 2. Mobile 390x844
    {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      report.home390 = await inspectPage(page, `${BASE_URL}/`, true);
      await page
        .locator('section[aria-label="Casamentos pé na areia no Itamambuca Eco Resort"]')
        .scrollIntoViewIfNeeded();
      await page.waitForTimeout(1000);
      await page.screenshot({ path: path.join(OUT_DIR, "s04-home-390.png") });

      report.casamentos390 = await inspectPage(
        page,
        `${BASE_URL}/casamentos-e-eventos`,
        false
      );
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(700);
      await page.screenshot({ path: path.join(OUT_DIR, "casamentos-hero-390.png") });
      await page.close();
    }

    fs.writeFileSync(path.join(OUT_DIR, "qa-casamentos.json"), JSON.stringify(report, null, 2), "utf8");
    console.log(JSON.stringify(report, null, 2));
  } finally {
    await browser.close();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
