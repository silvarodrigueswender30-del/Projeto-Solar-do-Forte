import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_DIR = path.resolve(__dirname, '..');
const PROJ_DIR = path.resolve(SITE_DIR, '..');
const STUDY_DIR = path.join(PROJ_DIR, '03-design', 'paridade', 'referencia-estudo');
const OUT_MD = path.join(PROJ_DIR, '06-qa', 'VARREDURA-DIREITOS.md');

function walk(dir, skipDirs = new Set(['node_modules', '.next', '.git'])) {
  const res = [];
  if (!fs.existsSync(dir)) return res;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skipDirs.has(entry.name)) continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) res.push(...walk(p, skipDirs));
    else res.push(p);
  }
  return res;
}

function sha256(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

const studyFiles = walk(STUDY_DIR, new Set());
const studyHashes = new Map();
for (const f of studyFiles) {
  if (f.endsWith('README.md') || f.endsWith('.mp4')) continue;
  studyHashes.set(sha256(f), path.relative(STUDY_DIR, f));
}

const siteFiles = walk(SITE_DIR);
const hashCollisions = [];
const forbiddenMatches = [];

const FORBIDDEN_PATTERNS = [
  /monte\.ae/gi,
  /Monte Real Estate/gi,
  /NeueMontreal/gi,
  /Golden Gate Properties/gi,
  /Ethan Thompson/gi,
  /Zayed Road/gi,
  /Almaty/gi,
  /Burj Al Arab/gi,
  /main_photo/gi,
  /v-1\.mp4/gi,
  /logotype-icon/gi,
  /partner-1-logo/gi,
  /__Iae_o|__lpy8O|__ZB9aQ|__TXGV0/g,
];

for (const f of siteFiles) {
  const rel = path.relative(SITE_DIR, f).replace(/\\/g, '/');
  if (rel.startsWith('scripts/varredura-direitos.mjs')) continue;
  const h = sha256(f);
  if (studyHashes.has(h)) {
    hashCollisions.push({ siteFile: rel, studyFile: studyHashes.get(h), sha256: h });
  }
  if (/\.(ts|tsx|js|mjs|css|json|svg|html|md|txt)$/i.test(f)) {
    const content = fs.readFileSync(f, 'utf8');
    for (const pat of FORBIDDEN_PATTERNS) {
      const m = content.match(pat);
      if (m) {
        forbiddenMatches.push({ siteFile: rel, pattern: pat.source, sample: m[0] });
      }
    }
  }
}

let gitIgnored = false;
let gitIgnoreOutput = '';
try {
  gitIgnoreOutput = execSync(
    'git check-ignore -v PROJETOS/itamambuca-eco-resort/03-design/paridade/referencia-estudo/README.md',
    { cwd: path.resolve(PROJ_DIR, '..', '..'), encoding: 'utf8' }
  ).trim();
  gitIgnored = gitIgnoreOutput.length > 0;
} catch (e) {
  gitIgnoreOutput = String(e.message || e);
}

const passed = hashCollisions.length === 0 && forbiddenMatches.length === 0 && gitIgnored;

const md = `# Varredura de Direitos Autorais e Isolamento — Itamambuca Eco Resort

- **Data:** ${new Date().toISOString()}
- **Arquivos de estudo indexados (SHA-256):** ${studyHashes.size}
- **Arquivos do novo projeto verificados:** ${siteFiles.length}
- **Colisões de hash SHA-256:** ${hashCollisions.length}
- **Ocorrências de strings/ativos proibidos do monte.ae:** ${forbiddenMatches.length}
- **Pasta \`referencia-estudo/\` ignorada no Git:** ${gitIgnored} (\`${gitIgnoreOutput}\`)
- **Pasta \`referencia-estudo/\` fora de \`site/\`:** true
- **Resultado:** ${passed ? 'APROVADO (0 violações)' : 'REPROVADO'}

${hashCollisions.length ? '## Colisões\n' + JSON.stringify(hashCollisions, null, 2) : ''}
${forbiddenMatches.length ? '## Strings Proibidas\n' + JSON.stringify(forbiddenMatches, null, 2) : ''}
`;

fs.mkdirSync(path.dirname(OUT_MD), { recursive: true });
fs.writeFileSync(OUT_MD, md, 'utf8');
console.log('VARREDURA DIREITOS:', { passed, hashCollisions: hashCollisions.length, forbiddenMatches: forbiddenMatches.length, gitIgnored });
if (!passed) process.exit(1);
