import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const sharp = require("sharp");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_DIR = path.resolve(__dirname, "..");
const PROJ_DIR = path.resolve(SITE_DIR, "..");
const RAW_DIR = path.join(PROJ_DIR, "03-design", "acervo-raw", "casamentos");
const VIDEO_RAW_PATH = path.join(PROJ_DIR, "video-img", "video", "casamento-hero-master.mp4");
const LOCAL_CARD_SRC = path.join(PROJ_DIR, "video-img", "img", "deck-03-casamento(1).jpg");
const OUT_DIR = path.join(SITE_DIR, "public", "media", "casamentos");

fs.mkdirSync(RAW_DIR, { recursive: true });
fs.mkdirSync(path.dirname(VIDEO_RAW_PATH), { recursive: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

const VIDEO_URL =
  "https://itamambuca.com.br/images/itamambuca-assets/casamentos/Short%20-%20Finais%20Casamento-horizontal_1.mp4";

const IMAGE_SOURCES = [
  // Editoriais (3)
  {
    id: "editorial-deck-praia",
    urls: [
      "https://itamambuca.com.br/templates/yootheme/cache/aa/2012-06-02%2013.40.33-aad792ca.webp",
      "https://itamambuca.com.br/templates/yootheme/cache/7d/2012-06-02%2013.40.33-7d5c2d43.jpeg",
    ],
  },
  {
    id: "editorial-taioba",
    urls: [
      "https://itamambuca.com.br/templates/yootheme/cache/67/taioba-casamento-espaco-670f34d2.webp",
      "https://itamambuca.com.br/templates/yootheme/cache/89/taioba-casamento-espaco-8911bba4.jpeg",
    ],
  },
  {
    id: "editorial-reserva",
    urls: [
      "https://itamambuca.com.br/templates/yootheme/cache/76/txt-02-7636a3c6.webp",
      "https://itamambuca.com.br/templates/yootheme/cache/a2/txt-02-a2d2d901.jpeg",
    ],
  },
  // Galeria Cerimonias (6)
  ...[1, 2, 3, 4, 5, 6].map((n) => ({
    id: `cerimonia-0${n}`,
    urls: [`https://itamambuca.com.br/images/itamambuca-assets/casamentos/deck-0${n}.jpg`],
  })),
  // Galeria Recepcao (6)
  ...[1, 2, 3, 4, 5].map((n) => ({
    id: `recepcao-0${n}`,
    urls: [`https://itamambuca.com.br/images/itamambuca-assets/casamentos/taioba-0${n}.jpg`],
  })),
  {
    id: "recepcao-06",
    urls: ["https://itamambuca.com.br/images/itamambuca-assets/casamentos/taioba-port_01.jpg"],
  },
];

async function downloadFirstOk(urls, destPath) {
  if (fs.existsSync(destPath) && fs.statSync(destPath).size > 4096) {
    return { status: "cached", url: urls[0] };
  }
  let lastErr = null;
  for (const url of urls) {
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
          Referer: "https://itamambuca.com.br/casamentos",
        },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 2048) throw new Error(`File too small (${buf.length}B) for ${url}`);
      fs.writeFileSync(destPath, buf);
      return { status: "downloaded", url, bytes: buf.length };
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr;
}

async function processToAvifPair(srcPath, baseName) {
  const meta = await sharp(srcPath).rotate().metadata();
  const origW = meta.width || 1200;
  const origH = meta.height || 800;

  // Garante 1600px de largura sem distorção, aplicando nitidez editorial leve
  const pipe1600 = sharp(srcPath)
    .rotate()
    .resize({ width: 1600, fit: "inside", kernel: "lanczos3", withoutEnlargement: false })
    .sharpen({ sigma: 0.7, m1: 0.5, m2: 1.5 });

  const out1600 = path.join(OUT_DIR, `${baseName}-1600.avif`);
  const out800 = path.join(OUT_DIR, `${baseName}-800.avif`);

  await pipe1600.clone().avif({ quality: 62, effort: 5 }).toFile(out1600);
  await sharp(srcPath)
    .rotate()
    .resize({ width: 800, fit: "inside", kernel: "lanczos3", withoutEnlargement: false })
    .sharpen({ sigma: 0.6 })
    .avif({ quality: 60, effort: 5 })
    .toFile(out800);

  const m16 = await sharp(out1600).metadata();
  return {
    id: baseName,
    orig: `${origW}x${origH}`,
    out1600: `${m16.width}x${m16.height}`,
    bytes1600: fs.statSync(out1600).size,
    bytes800: fs.statSync(out800).size,
  };
}

async function buildContactSheet(processedItems) {
  const cols = 4;
  const tileW = 340;
  const tileH = 220;
  const gap = 12;
  const labelH = 28;
  const rows = Math.ceil(processedItems.length / cols);
  const totalW = cols * tileW + (cols + 1) * gap;
  const totalH = rows * (tileH + labelH) + (rows + 1) * gap;

  const composites = [];
  for (let i = 0; i < processedItems.length; i++) {
    const item = processedItems[i];
    const r = Math.floor(i / cols);
    const c = i % cols;
    const x = gap + c * (tileW + gap);
    const y = gap + r * (tileH + labelH + gap);

    const avifPath = path.join(OUT_DIR, `${item.id}-800.avif`);
    const thumb = await sharp(avifPath)
      .resize({ width: tileW, height: tileH, fit: "cover" })
      .toBuffer();

    const lblSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${tileW}" height="${labelH}"><rect width="${tileW}" height="${labelH}" fill="#081A2F"/><text x="8" y="19" fill="#F9F7F3" font-family="sans-serif" font-size="12">${item.id} (${item.out1600})</text></svg>`;
    composites.push({ input: thumb, top: y, left: x });
    composites.push({ input: Buffer.from(lblSvg), top: y + tileH, left: x });
  }

  const sheetPath = path.join(RAW_DIR, "contato-casamentos.png");
  await sharp({
    create: { width: totalW, height: totalH, channels: 4, background: "#14181F" },
  })
    .composite(composites)
    .png({ compressionLevel: 8 })
    .toFile(sheetPath);
  return sheetPath;
}

async function main() {
  const report = { video: null, images: [] };

  console.log("1) Baixando vídeo oficial da hero de casamentos...");
  report.video = await downloadFirstOk([VIDEO_URL], VIDEO_RAW_PATH);
  console.log("   Video:", report.video, "size:", fs.statSync(VIDEO_RAW_PATH).size);

  console.log("2) Processando foto local do card S04...");
  if (!fs.existsSync(LOCAL_CARD_SRC)) {
    throw new Error(`Foto local não encontrada: ${LOCAL_CARD_SRC}`);
  }
  report.images.push(await processToAvifPair(LOCAL_CARD_SRC, "card-deck-casamento"));

  console.log("3) Baixando e convertendo as 15 imagens oficiais de /casamentos para AVIF...");
  for (const item of IMAGE_SOURCES) {
    const ext = item.urls[0].endsWith(".webp") ? ".webp" : ".jpg";
    const rawFile = path.join(RAW_DIR, `${item.id}${ext}`);
    const dl = await downloadFirstOk(item.urls, rawFile);
    const info = await processToAvifPair(rawFile, item.id);
    report.images.push({ ...info, dlStatus: dl.status });
    console.log(`   - ${item.id}: ${info.orig} -> ${info.out1600} (${Math.round(info.bytes1600 / 1024)} KB)`);
  }

  const contactPath = await buildContactSheet(report.images);
  fs.writeFileSync(path.join(RAW_DIR, "manifest.json"), JSON.stringify(report, null, 2), "utf8");
  console.log("4) Prancha de contato gerada:", contactPath);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
