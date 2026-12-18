import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_DIR = path.resolve(__dirname, '..');
const PROJ_DIR = path.resolve(SITE_DIR, '..');
const RAW_DIR = path.join(PROJ_DIR, '03-design', 'acervo-raw');
const OUT_MEDIA_DIR = path.join(SITE_DIR, 'public', 'media', 'acomodacoes');
const MANIFEST_PATH = path.join(RAW_DIR, 'manifest.json');

fs.mkdirSync(RAW_DIR, { recursive: true });
fs.mkdirSync(OUT_MEDIA_DIR, { recursive: true });

const SITE_SOURCES = {
  'suite-luxo': [
    { name: 'site-luxo-05', url: 'https://itamambuca.com.br/templates/yootheme/cache/38/luxo-05-38ade04f.webp', fallback: 'https://itamambuca.com.br/templates/yootheme/cache/0c/luxo-05-0c17571a.jpeg' },
    { name: 'site-luxo-06', url: 'https://itamambuca.com.br/templates/yootheme/cache/bd/luxo-06-bd9ff2bb.webp', fallback: 'https://itamambuca.com.br/templates/yootheme/cache/61/luxo-06-6191a440.jpeg' },
    { name: 'site-luxo-01', url: 'https://itamambuca.com.br/templates/yootheme/cache/c8/luxo1-c87dadfa.webp', fallback: 'https://itamambuca.com.br/templates/yootheme/cache/cb/luxo1-cbec2c51.jpeg' },
    { name: 'site-luxo-02', url: 'https://itamambuca.com.br/templates/yootheme/cache/4d/luxo2-4d4fbf0e.webp', fallback: 'https://itamambuca.com.br/templates/yootheme/cache/a6/luxo2-a66adf0b.jpeg' },
    { name: 'site-luxo-03', url: 'https://itamambuca.com.br/templates/yootheme/cache/87/luxo3-87714c9d.webp', fallback: 'https://itamambuca.com.br/templates/yootheme/cache/82/luxo3-82e88e3d.jpeg' },
  ],
  bangalo: [
    { name: 'site-bangalo-01', url: 'https://itamambuca.com.br/templates/yootheme/cache/33/new-bangalo-33b4dd68.webp', fallback: 'https://itamambuca.com.br/templates/yootheme/cache/92/new-bangalo-925b81eb.jpeg' },
    { name: 'site-bangalo-02', url: 'https://itamambuca.com.br/templates/yootheme/cache/b5/new-bangalo-2-b5fd8fd8.webp', fallback: 'https://itamambuca.com.br/templates/yootheme/cache/8c/new-bangalo-2-8cdcba95.jpeg' },
    { name: 'site-bangalo-03', url: 'https://itamambuca.com.br/templates/yootheme/cache/7f/new-bangalo-3-7fc37c4b.webp', fallback: 'https://itamambuca.com.br/templates/yootheme/cache/a8/new-bangalo-3-a85eeba3.jpeg' },
  ],
  'suite-master': [
    { name: 'site-master-01', url: 'https://itamambuca.com.br/templates/yootheme/cache/de/master-01-dec0d0d2.webp', fallback: 'https://itamambuca.com.br/templates/yootheme/cache/26/master-01-2635e85c.jpeg' },
    { name: 'site-master-02', url: 'https://itamambuca.com.br/templates/yootheme/cache/5b/master-02-5bf2c226.webp', fallback: 'https://itamambuca.com.br/templates/yootheme/cache/4b/master-02-4bb31b06.jpeg' },
    { name: 'site-master-03', url: 'https://itamambuca.com.br/templates/yootheme/cache/91/master-03-91cc31b5.webp', fallback: 'https://itamambuca.com.br/templates/yootheme/cache/6f/master-03-6f314a30.jpeg' },
    { name: 'site-master-04', url: 'https://itamambuca.com.br/templates/yootheme/cache/8a/master-04-8ae7e18f.webp', fallback: 'https://itamambuca.com.br/templates/yootheme/cache/90/master-04-90befdb2.jpeg' },
    { name: 'site-master-05', url: 'https://itamambuca.com.br/templates/yootheme/cache/40/master-05-40d9121c.webp', fallback: 'https://itamambuca.com.br/templates/yootheme/cache/b4/master-05-b43cac84.jpeg' },
    { name: 'site-master-06', url: 'https://itamambuca.com.br/templates/yootheme/cache/c5/master-06-c5eb00e8.webp', fallback: 'https://itamambuca.com.br/templates/yootheme/cache/d9/master-06-d9ba5fde.jpeg' },
    { name: 'site-master-07', url: 'https://itamambuca.com.br/templates/yootheme/cache/0f/master-07-0fd5f37b.webp', fallback: 'https://itamambuca.com.br/templates/yootheme/cache/fd/master-07-fd380ee8.jpeg' },
  ],
};

const OMNIBEES_IDS = {
  'suite-luxo': ['1613964', '1613965', '1613963', '717202'],
  'suite-luxo-pcd': ['728750', '728751', '728752', '728753', '728754', '728755', '728756'],
  bangalo: ['1611187', '1611188', '1611189', '1611190', '1611191', '1611192', '1611193'],
  'suite-master': ['1613975', '1613968', '1613974', '1613973', '1613981', '717207', '717206'],
  'suite-master-casal': ['690403', '690404', '690406', '690405'],
};

const FETCH_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  Accept: 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
};

async function fetchBuffer(url) {
  const res = await fetch(url, { headers: FETCH_HEADERS, redirect: 'follow' });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const ct = res.headers.get('content-type') || '';
  if (!ct.includes('image') && !url.endsWith('.jpg') && !url.endsWith('.webp') && !url.endsWith('.jpeg')) {
    throw new Error(`Not image content-type (${ct}) for ${url}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 4000) throw new Error(`Too small (${buf.length}B) for ${url}`);
  return buf;
}

async function fetchYoothemeGallery(pageUrl, prefix) {
  const res = await fetch(pageUrl, { headers: { ...FETCH_HEADERS, Accept: 'text/html' } });
  if (!res.ok) throw new Error(`HTML HTTP ${res.status} for ${pageUrl}`);
  const html = await res.text();
  const urls = new Set();
  const re = /\/templates\/yootheme\/cache\/[a-z0-9]{2}\/([a-z0-9_-]+)-[a-f0-9]+\.(webp|jpeg|jpg)/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    const full = `https://itamambuca.com.br${m[0]}`;
    const base = m[1].toLowerCase();
    if (
      base.includes('logo') ||
      base.includes('icon') ||
      base.includes('selo') ||
      base.includes('mapa') ||
      base.includes('banner-cta')
    ) {
      continue;
    }
    urls.add(full);
  }
  // Agrupar pelo basename sem hash e preferir .webp
  const bySlug = new Map();
  for (const u of urls) {
    const fname = path.basename(u);
    const stem = fname.replace(/-[a-f0-9]+\.(webp|jpeg|jpg)$/i, '');
    const prev = bySlug.get(stem);
    if (!prev || u.endsWith('.webp')) bySlug.set(stem, u);
  }
  const items = [];
  let idx = 1;
  for (const [stem, u] of bySlug.entries()) {
    items.push({ name: `${prefix}-${String(idx++).padStart(2, '0')}-${stem}`, url: u });
  }
  return items;
}

async function computePerceptualVec(buf) {
  const { data } = await sharp(buf).grayscale().resize(16, 16, { fit: 'fill' }).raw().toBuffer({ resolveWithObject: true });
  return Array.from(data);
}

function vecDistance(a, b) {
  let sum = 0;
  for (let i = 0; i < a.length; i++) sum += Math.abs(a[i] - b[i]);
  return sum / a.length;
}

async function makeContactSheet(cat, items) {
  if (!items.length) return;
  const cols = 4;
  const cellW = 360;
  const cellH = 270;
  const rows = Math.ceil(items.length / cols);
  const sheetW = cols * cellW;
  const sheetH = rows * cellH;

  const composites = [];
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const col = i % cols;
    const row = Math.floor(i / cols);
    const thumb = await sharp(it.rawPath)
      .resize(cellW - 16, cellH - 54, { fit: 'cover' })
      .toBuffer();
    const svgLabel = Buffer.from(
      `<svg width="${cellW - 16}" height="34">
        <rect width="${cellW - 16}" height="34" fill="#1a1714" rx="6"/>
        <text x="8" y="21" font-family="sans-serif" font-size="13" fill="#faf7f2">${it.id} (${it.width}x${it.height})</text>
      </svg>`
    );
    composites.push({ input: thumb, left: col * cellW + 8, top: row * cellH + 8 });
    composites.push({ input: svgLabel, left: col * cellW + 8, top: row * cellH + cellH - 42 });
  }

  await sharp({
    create: { width: sheetW, height: sheetH, channels: 3, background: { r: 241, g: 234, b: 224 } },
  })
    .composite(composites)
    .png()
    .toFile(path.join(RAW_DIR, `preview-${cat}.png`));
}

async function runFetchPhase() {
  const catalog = {};

  // 1. Extrair SPA ArmaZen e Gastronomia de itamambuca.com.br
  const spaItems = await fetchYoothemeGallery('https://itamambuca.com.br/o-resort/spa-armazen', 'site-spa');
  const gastroItems = await fetchYoothemeGallery('https://itamambuca.com.br/o-resort/gastronomia', 'site-gastro');

  const allCategories = {
    'suite-luxo': [...SITE_SOURCES['suite-luxo']],
    'suite-luxo-pcd': [],
    bangalo: [...SITE_SOURCES.bangalo],
    'suite-master': [...SITE_SOURCES['suite-master']],
    'suite-master-casal': [],
    'spa-armazen': spaItems,
    'gastronomia-taioba': gastroItems,
  };

  // Adicionar Omnibees (tenta imagem original sem crop; cai para 0x657)
  for (const [cat, ids] of Object.entries(OMNIBEES_IDS)) {
    for (const id of ids) {
      allCategories[cat].push({
        name: `omnibees-${id}`,
        url: `https://media.omnibees.com/Images/13286/RoomTypes/${id}.jpg`,
        fallback: `https://media.omnibees.com/Images/13286/RoomTypes/0x657/${id}.jpg?sizeCat=Keepratio`,
      });
    }
  }

  for (const [cat, items] of Object.entries(allCategories)) {
    const catRawDir = path.join(RAW_DIR, cat);
    fs.mkdirSync(catRawDir, { recursive: true });
    const downloaded = [];

    for (const item of items) {
      let buf = null;
      let usedUrl = item.url;
      let sourceKind = item.name.startsWith('omnibees-') ? 'omnibees' : 'site';
      try {
        buf = await fetchBuffer(item.url);
      } catch {
        if (item.fallback) {
          try {
            usedUrl = item.fallback;
            buf = await fetchBuffer(item.fallback);
          } catch (err2) {
            console.warn(`[WARN] Falha ao baixar ${cat}/${item.name}: ${err2.message}`);
            continue;
          }
        } else {
          console.warn(`[WARN] Falha ao baixar ${cat}/${item.name}`);
          continue;
        }
      }

      try {
        const meta = await sharp(buf).metadata();
        const w = meta.width || 0;
        const h = meta.height || 0;
        if (w < 400 || h < 260) {
          console.log(`[SKIP SMALL] ${cat}/${item.name} -> ${w}x${h}`);
          continue;
        }
        const vec = await computePerceptualVec(buf);
        const rawPath = path.join(catRawDir, `${item.name}.${meta.format === 'webp' ? 'webp' : 'jpg'}`);
        fs.writeFileSync(rawPath, buf);
        downloaded.push({
          id: item.name,
          category: cat,
          sourceKind,
          usedUrl,
          rawPath,
          width: w,
          height: h,
          pixels: w * h,
          vec,
        });
      } catch (e) {
        console.warn(`[WARN] Imagem invalida ${cat}/${item.name}: ${e.message}`);
      }
    }

    // Deduplicar mantendo a de maior resolucao (ou preferencia site se empatar)
    downloaded.sort((a, b) => b.pixels - a.pixels);
    const unique = [];
    for (const cand of downloaded) {
      const dup = unique.find((u) => vecDistance(u.vec, cand.vec) < 7.5);
      if (dup) {
        console.log(`[DEDUP] ${cat}: descartado ${cand.id} (${cand.width}x${cand.height}) por duplicidade com ${dup.id} (${dup.width}x${dup.height})`);
        continue;
      }
      unique.push({
        id: cand.id,
        category: cand.category,
        sourceKind: cand.sourceKind,
        usedUrl: cand.usedUrl,
        rawPath: cand.rawPath,
        width: cand.width,
        height: cand.height,
        vec: cand.vec,
        keep: true,
      });
    }

    catalog[cat] = unique.map(({ vec: _vec, ...rest }) => rest);
    await makeContactSheet(cat, unique);
    console.log(`[FETCH OK] ${cat}: ${unique.length} fotos unicas -> preview-${cat}.png`);
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(catalog, null, 2), 'utf8');
  console.log('Manifesto salvo em:', MANIFEST_PATH);
}

async function runProcessPhase() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    throw new Error('manifest.json nao encontrado. Rode --phase=fetch primeiro.');
  }
  const catalog = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const outputSummary = {};
  const comparisonPairs = [];

  for (const [cat, items] of Object.entries(catalog)) {
    const catOutDir = path.join(OUT_MEDIA_DIR, cat);
    fs.mkdirSync(catOutDir, { recursive: true });
    // Limpa arquivos antigos do diretorio antes de exportar curadoria final
    for (const old of fs.readdirSync(catOutDir)) {
      fs.unlinkSync(path.join(catOutDir, old));
    }

    const active = items.filter((it) => it.keep !== false);
    outputSummary[cat] = [];

    for (let i = 0; i < active.length; i++) {
      const it = active[i];
      const slugName = `${String(i + 1).padStart(2, '0')}-${it.id.replace(/[^a-z0-9_-]/gi, '-')}`;
      let inputPath = it.rawPath;
      let tmpCleanPath = null;

      // Denoise bilateral leve via OpenCV antes de upscale em imagens menores que 1200px
      let tmpInPath = null;
      if (it.width < 1200) {
        tmpInPath = path.join(RAW_DIR, `_in_${cat}_${it.id}.png`);
        tmpCleanPath = path.join(RAW_DIR, `_clean_${cat}_${it.id}.png`);
        await sharp(it.rawPath).png().toFile(tmpInPath);
        const pyCode = [
          'import cv2, sys',
          'img = cv2.imread(sys.argv[1], cv2.IMREAD_COLOR)',
          'assert img is not None, "imread failed"',
          'den = cv2.bilateralFilter(img, d=5, sigmaColor=22, sigmaSpace=22)',
          'cv2.imwrite(sys.argv[2], den)',
        ].join('\n');
        execFileSync('python', ['-c', pyCode, tmpInPath, tmpCleanPath]);
        inputPath = tmpCleanPath;
      }

      const out1600 = path.join(catOutDir, `${slugName}-1600.avif`);
      const out800 = path.join(catOutDir, `${slugName}-800.avif`);

      const isLowRes = it.width < 1200;
      const sharpArgs = isLowRes
        ? { sigma: 1.0, m1: 0.9, m2: 1.8 }
        : { sigma: 0.8, m1: 0.8, m2: 1.4 };

      await sharp(inputPath)
        .resize({ width: 1600, kernel: sharp.kernel.lanczos3, withoutEnlargement: false })
        .modulate({ saturation: isLowRes ? 1.04 : 1.02 })
        .sharpen(sharpArgs)
        .avif({ quality: 78, effort: 6 })
        .toFile(out1600);

      await sharp(inputPath)
        .resize({ width: 800, kernel: sharp.kernel.lanczos3, withoutEnlargement: false })
        .modulate({ saturation: isLowRes ? 1.04 : 1.02 })
        .sharpen({ sigma: 0.7, m1: 0.7, m2: 1.2 })
        .avif({ quality: 74, effort: 6 })
        .toFile(out800);

      const m1600 = await sharp(out1600).metadata();
      const s1600 = fs.statSync(out1600).size;
      const s800 = fs.statSync(out800).size;

      if (tmpInPath && fs.existsSync(tmpInPath)) fs.unlinkSync(tmpInPath);
      if (tmpCleanPath && fs.existsSync(tmpCleanPath)) fs.unlinkSync(tmpCleanPath);

      const entry = {
        id: it.id,
        src: `/media/acomodacoes/${cat}/${slugName}-1600.avif`,
        src800: `/media/acomodacoes/${cat}/${slugName}-800.avif`,
        origSize: `${it.width}x${it.height}`,
        outSize: `${m1600.width}x${m1600.height}`,
        bytes1600: s1600,
        bytes800: s800,
      };
      outputSummary[cat].push(entry);

      if (i === 0 && ['bangalo', 'suite-luxo', 'suite-master-casal', 'spa-armazen'].includes(cat)) {
        comparisonPairs.push({ cat, rawPath: it.rawPath, avifPath: out1600, origSize: entry.origSize, outSize: entry.outSize });
      }
    }
    console.log(`[AVIF OK] ${cat}: ${outputSummary[cat].length} fotos processadas (x2 tamanhos)`);
  }

  // Gerar comparativo PNG Antes x Depois (decodificando os .avif gerados)
  if (comparisonPairs.length > 0) {
    const rowH = 340;
    const totalW = 1400;
    const totalH = comparisonPairs.length * rowH;
    const compLayers = [];
    for (let i = 0; i < comparisonPairs.length; i++) {
      const p = comparisonPairs[i];
      const beforeThumb = await sharp(p.rawPath).resize(670, 290, { fit: 'cover' }).toBuffer();
      const afterThumb = await sharp(p.avifPath).resize(670, 290, { fit: 'cover' }).toBuffer();
      const hdr = Buffer.from(
        `<svg width="1360" height="32">
          <rect width="1360" height="32" fill="#1a1714" rx="6"/>
          <text x="12" y="21" font-family="sans-serif" font-size="14" fill="#d6b88c">${p.cat.toUpperCase()} — ANTES (${p.origSize}) vs DEPOIS AVIF (${p.outSize})</text>
        </svg>`
      );
      compLayers.push({ input: hdr, left: 20, top: i * rowH + 8 });
      compLayers.push({ input: beforeThumb, left: 20, top: i * rowH + 44 });
      compLayers.push({ input: afterThumb, left: 710, top: i * rowH + 44 });
    }
    await sharp({
      create: { width: totalW, height: totalH, channels: 3, background: { r: 241, g: 234, b: 224 } },
    })
      .composite(compLayers)
      .png()
      .toFile(path.join(RAW_DIR, 'comparativo-upscale.png'));
  }

  const outJson = path.join(RAW_DIR, 'processed-media.json');
  fs.writeFileSync(outJson, JSON.stringify(outputSummary, null, 2), 'utf8');
  console.log('Resumo AVIF salvo em:', outJson);
}

const phase = process.argv.find((a) => a.startsWith('--phase='))?.split('=')[1] || 'fetch';
if (phase === 'fetch') {
  await runFetchPhase();
} else if (phase === 'process') {
  await runProcessPhase();
} else {
  throw new Error(`Fase desconhecida: ${phase}`);
}
