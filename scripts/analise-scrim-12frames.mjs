import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const sharp = require('sharp');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_DIR = path.resolve(__dirname, '..');
const PROJ_DIR = path.resolve(SITE_DIR, '..');
const QA_HERO_DIR = path.join(PROJ_DIR, '06-qa', 'casamentos-hero');
const FRAMES_DIR = path.join(QA_HERO_DIR, 'frames');

// Tema 2 --ita-color-bg-inverse (#081A2F) & --ita-color-text-inverse (#F9F7F3)
const BG_INV = [8, 26, 47];
const TEXT_INV = [249, 247, 243];
// Subtitle 92% text-inverse over local surface approximation / effective text luminance,
// Wait: semi-transparent text mixes WITH its local background! Let's compute exact blended foreground fg(bg, opacity).
function blendColor(fg, bg, alpha) {
  return [
    fg[0] * alpha + bg[0] * (1 - alpha),
    fg[1] * alpha + bg[1] * (1 - alpha),
    fg[2] * alpha + bg[2] * (1 - alpha),
  ];
}

function srgbToLin(c) {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

function relLuminance(r, g, b) {
  return 0.2126 * srgbToLin(r) + 0.7152 * srgbToLin(g) + 0.0722 * srgbToLin(b);
}

function contrastRatio(lum1, lum2) {
  const lMax = Math.max(lum1, lum2);
  const lMin = Math.min(lum1, lum2);
  return (lMax + 0.05) / (lMin + 0.05);
}

function hsvSaturation(r, g, b) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  return max === 0 ? 0 : (max - min) / max;
}

// ANTES: linear-gradient(180deg, 48% 0%, 56% 45%, 92% 100%)
function alphaAntes(x, y, W, H) {
  const yf = y / H;
  if (yf <= 0.45) {
    return 0.48 + (0.56 - 0.48) * (yf / 0.45);
  }
  return 0.56 + (0.92 - 0.56) * ((yf - 0.45) / 0.55);
}

// DEPOIS (Scrim localizado em camadas com mask-image vertical na camada esquerda)
function alphaDepois(x, y, W, H) {
  const xf = x / W;
  const yf = y / H;

  const aBase = 0.08;
  const aTop = y < 160 ? 0.30 * (1 - y / 160) : 0;

  let aBottom = 0;
  if (yf > 0.58 && yf <= 0.75) {
    aBottom = 0.11 * ((yf - 0.58) / (0.75 - 0.58));
  } else if (yf > 0.75 && yf <= 0.85) {
    aBottom = 0.11 + (0.60 - 0.11) * ((yf - 0.75) / (0.85 - 0.75));
  } else if (yf > 0.85) {
    aBottom = 0.60 + (0.68 - 0.60) * ((yf - 0.85) / (1 - 0.85));
  }

  let aLeftRaw = 0;
  if (xf <= 0.18) {
    aLeftRaw = 0.60 + (0.54 - 0.60) * (xf / 0.18);
  } else if (xf <= 0.35) {
    aLeftRaw = 0.54 + (0.44 - 0.54) * ((xf - 0.18) / (0.35 - 0.18));
  } else if (xf <= 0.42) {
    aLeftRaw = 0.44 + (0.34 - 0.44) * ((xf - 0.35) / 0.07);
  } else if (xf <= 0.45) {
    aLeftRaw = 0.34 + (0.04 - 0.34) * ((xf - 0.42) / 0.03);
  } else if (xf <= 0.62) {
    aLeftRaw = 0.04 * (1 - (xf - 0.45) / 0.17);
  }

  let maskLeft = 0;
  if (yf > 0.06 && yf <= 0.13) {
    maskLeft = (yf - 0.06) / (0.13 - 0.06);
  } else if (yf > 0.13 && yf <= 0.75) {
    maskLeft = 1;
  } else if (yf > 0.75 && yf <= 0.82) {
    maskLeft = 1 - (yf - 0.75) / (0.82 - 0.75);
  }

  const aLeft = aLeftRaw * maskLeft;
  return 1 - (1 - aBase) * (1 - aTop) * (1 - aBottom) * (1 - aLeft);
}

// Element boxes relative to 1440x823 hero container (can be overwritten if dom-boxes.json exists)
const DEFAULT_BOXES = {
  breadcrumb: { x0: 44, y0: 215, x1: 260, y1: 238, textOpacity: 0.70, minRatio: 4.5, label: 'Breadcrumb (13px, 70%)' },
  eyebrow:    { x0: 44, y0: 278, x1: 420, y1: 300, textOpacity: 1.0,  minRatio: 4.5, label: 'Eyebrow (13px, 100%)' },
  h1:         { x0: 44, y0: 316, x1: 684, y1: 455, textOpacity: 1.0,  minRatio: 3.0, label: 'H1 (56-62px, 100%)' },
  subtitulo:  { x0: 44, y0: 479, x1: 660, y1: 575, textOpacity: 0.92, minRatio: 4.5, label: 'Subtítulo (18px, 92%)' },
  botoesLink: { x0: 440, y0: 607, x1: 680, y1: 655, textOpacity: 1.0, minRatio: 4.5, label: 'Link Ver fotos / Botões' },
  metrica1:   { x0: 44,  y0: 711, x1: 350, y1: 775, textOpacity: 0.75, minRatio: 4.5, label: 'Métrica 1 (dt 75% / dd 100%)' },
  metrica2:   { x0: 380, y0: 711, x1: 680, y1: 775, textOpacity: 0.75, minRatio: 4.5, label: 'Métrica 2 (dt 75% / dd 100%)' },
  metrica3:   { x0: 720, y0: 711, x1: 1020, y1: 775, textOpacity: 0.75, minRatio: 4.5, label: 'Métrica 3 (dt 75% / dd 100%)' },
  metrica4:   { x0: 1060, y0: 711, x1: 1380, y1: 775, textOpacity: 0.75, minRatio: 4.5, label: 'Métrica 4 (dt 75% / dd 100%)' },
};

const domBoxesPath = path.join(QA_HERO_DIR, 'dom-boxes-1440.json');
let BOXES = DEFAULT_BOXES;
if (fs.existsSync(domBoxesPath)) {
  try {
    BOXES = JSON.parse(fs.readFileSync(domBoxesPath, 'utf8'));
  } catch {}
}

function quantile(sortedArr, q) {
  if (!sortedArr.length) return 0;
  const idx = Math.min(sortedArr.length - 1, Math.max(0, Math.floor(sortedArr.length * q)));
  return sortedArr[idx];
}

async function analyze() {
  const frameFiles = fs
    .readdirSync(FRAMES_DIR)
    .filter((f) => /^frame-\d+\.png$/i.test(f))
    .sort();

  if (frameFiles.length !== 12) {
    throw new Error(`Esperado 12 frames em ${FRAMES_DIR}, encontrado ${frameFiles.length}`);
  }

  const W = 1440;
  const H = 823;

  // 1. Alpha envelope audit
  let maxAlphaGlobal = 0;
  let maxAlphaCenterRight = 0;
  const crX0 = Math.floor(W * 0.45);
  const crX1 = W;
  const crY0 = Math.floor(H * 0.15);
  const crY1 = Math.floor(H * 0.75);

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const a = alphaDepois(x, y, W, H);
      if (a > maxAlphaGlobal) maxAlphaGlobal = a;
      if (x >= crX0 && x < crX1 && y >= crY0 && y < crY1) {
        if (a > maxAlphaCenterRight) maxAlphaCenterRight = a;
      }
    }
  }

  const frameRows = [];
  const contrastMatrix = [];

  for (let i = 0; i < frameFiles.length; i++) {
    const file = frameFiles[i];
    const { data, info } = await sharp(path.join(FRAMES_DIR, file))
      .raw()
      .ensureAlpha()
      .toBuffer({ resolveWithObject: true });

    if (info.width !== W || info.height !== H) {
      throw new Error(`Dimensao inesperada em ${file}: ${info.width}x${info.height}`);
    }

    // Center-right stats (RAW vs ANTES vs DEPOIS)
    let sumLumRaw = 0, sumLumAntes = 0, sumLumDepois = 0;
    let sumSatRaw = 0, sumSatAntes = 0, sumSatDepois = 0;
    let crCount = 0;

    for (let y = crY0; y < crY1; y += 2) {
      for (let x = crX0; x < crX1; x += 2) {
        const idx = (y * W + x) * 4;
        const r = data[idx], g = data[idx + 1], b = data[idx + 2];

        const aA = alphaAntes(x, y, W, H);
        const cA = blendColor(BG_INV, [r, g, b], aA);

        const aD = alphaDepois(x, y, W, H);
        const cD = blendColor(BG_INV, [r, g, b], aD);

        sumLumRaw += relLuminance(r, g, b);
        sumLumAntes += relLuminance(cA[0], cA[1], cA[2]);
        sumLumDepois += relLuminance(cD[0], cD[1], cD[2]);

        sumSatRaw += hsvSaturation(r, g, b);
        sumSatAntes += hsvSaturation(cA[0], cA[1], cA[2]);
        sumSatDepois += hsvSaturation(cD[0], cD[1], cD[2]);
        crCount++;
      }
    }

    const lumRaw = sumLumRaw / crCount;
    const lumAntes = sumLumAntes / crCount;
    const lumDepois = sumLumDepois / crCount;
    const satRaw = sumSatRaw / crCount;
    const satAntes = sumSatAntes / crCount;
    const satDepois = sumSatDepois / crCount;

    frameRows.push({
      frame: file,
      lumRaw,
      lumAntes,
      lumDepois,
      lumRetainedAntesPct: (lumAntes / lumRaw) * 100,
      lumRetainedDepoisPct: (lumDepois / lumRaw) * 100,
      satRaw,
      satAntes,
      satDepois,
      satRetainedAntesPct: (satAntes / satRaw) * 100,
      satRetainedDepoisPct: (satDepois / satRaw) * 100,
    });

    // Element contrast ratios per frame (sampling every 2px inside bounding box)
    const frameContrast = { frame: file };
    for (const [key, box] of Object.entries(BOXES)) {
      const ratiosDepois = [];
      const ratiosAntes = [];
      const xStart = Math.max(0, Math.round(box.x0));
      const xEnd = Math.min(W, Math.round(box.x1));
      const yStart = Math.max(0, Math.round(box.y0));
      const yEnd = Math.min(H, Math.round(box.y1));

      for (let y = yStart; y < yEnd; y += 2) {
        for (let x = xStart; x < xEnd; x += 2) {
          const idx = (y * W + x) * 4;
          const raw = [data[idx], data[idx + 1], data[idx + 2]];

          const bgD = blendColor(BG_INV, raw, alphaDepois(x, y, W, H));
          const fgD = blendColor(TEXT_INV, bgD, box.textOpacity);
          ratiosDepois.push(contrastRatio(relLuminance(...fgD), relLuminance(...bgD)));

          const bgA = blendColor(BG_INV, raw, alphaAntes(x, y, W, H));
          const fgA = blendColor(TEXT_INV, bgA, box.textOpacity);
          ratiosAntes.push(contrastRatio(relLuminance(...fgA), relLuminance(...bgA)));
        }
      }
      ratiosDepois.sort((a, b) => a - b);
      ratiosAntes.sort((a, b) => a - b);

      frameContrast[key] = {
        minDepois: ratiosDepois[0],
        p10Depois: quantile(ratiosDepois, 0.10), // 10th lowest percentile (brightest 10% pixels behind text)
        medianDepois: quantile(ratiosDepois, 0.50),
        p10Antes: quantile(ratiosAntes, 0.10),
        passMin: ratiosDepois[0] >= box.minRatio,
        passP10: quantile(ratiosDepois, 0.10) >= box.minRatio,
      };
    }
    contrastMatrix.push(frameContrast);
  }

  const avg = (arr, fn) => arr.reduce((s, x) => s + fn(x), 0) / arr.length;

  const summary = {
    maxAlphaGlobalPct: +(maxAlphaGlobal * 100).toFixed(2),
    maxAlphaCenterRightPct: +(maxAlphaCenterRight * 100).toFixed(2),
    meanLumRaw: +avg(frameRows, (r) => r.lumRaw).toFixed(4),
    meanLumAntes: +avg(frameRows, (r) => r.lumAntes).toFixed(4),
    meanLumDepois: +avg(frameRows, (r) => r.lumDepois).toFixed(4),
    meanLumRetainedAntesPct: +avg(frameRows, (r) => r.lumRetainedAntesPct).toFixed(1),
    meanLumRetainedDepoisPct: +avg(frameRows, (r) => r.lumRetainedDepoisPct).toFixed(1),
    meanSatRawPct: +(avg(frameRows, (r) => r.satRaw) * 100).toFixed(1),
    meanSatAntesPct: +(avg(frameRows, (r) => r.satAntes) * 100).toFixed(1),
    meanSatDepoisPct: +(avg(frameRows, (r) => r.satDepois) * 100).toFixed(1),
    meanSatRetainedDepoisPct: +avg(frameRows, (r) => r.satRetainedDepoisPct).toFixed(1),
    allFramesLumPass75: frameRows.every((r) => r.lumRetainedDepoisPct >= 75),
    worstElementP10: {},
    worstElementMin: {},
  };

  for (const key of Object.keys(BOXES)) {
    const p10s = contrastMatrix.map((c) => c[key].p10Depois);
    const mins = contrastMatrix.map((c) => c[key].minDepois);
    summary.worstElementP10[key] = +Math.min(...p10s).toFixed(2);
    summary.worstElementMin[key] = +Math.min(...mins).toFixed(2);
  }

  // Build Markdown report
  let md = `# Análise Matemática do Scrim em 12 Frames — Hero Casamentos\n\n`;
  md += `- **Alpha máximo global (meta ≤ 72%):** ${summary.maxAlphaGlobalPct}%\n`;
  md += `- **Alpha máximo centro-direita (x 45%–100%, y 15%–75%, meta ≤ 22%):** ${summary.maxAlphaCenterRightPct}%\n`;
  md += `- **Luminância média retida no centro-direita (DEPOIS / RAW, meta ≥ 75%):** **${summary.meanLumRetainedDepoisPct}%** (antes era ${summary.meanLumRetainedAntesPct}%)\n`;
  md += `- **Saturação HSV média retida no centro-direita (DEPOIS / RAW):** **${summary.meanSatRetainedDepoisPct}%** (RAW ${summary.meanSatRawPct}% → ANTES ${summary.meanSatAntesPct}% → DEPOIS ${summary.meanSatDepoisPct}%)\n\n`;

  md += `## 1. Luminância e Saturação Centro-Direita por Frame\n\n`;
  md += `| Frame | Lum RAW | Lum ANTES | Lum DEPOIS | Retenção DEPOIS | Sat RAW | Sat ANTES | Sat DEPOIS | Retenção Sat |\n`;
  md += `|---|---:|---:|---:|---:|---:|---:|---:|---:|\n`;
  for (const r of frameRows) {
    md += `| ${r.frame} | ${r.lumRaw.toFixed(4)} | ${r.lumAntes.toFixed(4)} | ${r.lumDepois.toFixed(4)} | **${r.lumRetainedDepoisPct.toFixed(1)}%** | ${(r.satRaw*100).toFixed(1)}% | ${(r.satAntes*100).toFixed(1)}% | ${(r.satDepois*100).toFixed(1)}% | ${r.satRetainedDepoisPct.toFixed(1)}% |\n`;
  }

  md += `\n## 2. Contraste WCAG 2.1 Real por Elemento e Frame (P10 / Min atrás do texto)\n\n`;
  const boxKeys = Object.keys(BOXES);
  md += `| Frame | ${boxKeys.map((k) => BOXES[k].label).join(' | ')} |\n`;
  md += `|---|${boxKeys.map(() => '---:').join('|')}|\n`;
  for (const c of contrastMatrix) {
    const cols = boxKeys.map((k) => {
      const v = c[k];
      const tag = v.passMin ? 'OK' : v.passP10 ? 'P10-OK' : 'FAIL';
      return `${v.p10Depois.toFixed(2)}:1 (min ${v.minDepois.toFixed(2)}) [${tag}]`;
    });
    md += `| ${c.frame} | ${cols.join(' | ')} |\n`;
  }

  fs.writeFileSync(path.join(QA_HERO_DIR, 'ANALISE-12FRAMES.md'), md, 'utf8');
  fs.writeFileSync(path.join(QA_HERO_DIR, 'analise-12frames.json'), JSON.stringify({ summary, frameRows, contrastMatrix }, null, 2), 'utf8');
  console.log('SUMMARY:', JSON.stringify(summary, null, 2));
}

analyze().catch((e) => {
  console.error(e);
  process.exit(1);
});
