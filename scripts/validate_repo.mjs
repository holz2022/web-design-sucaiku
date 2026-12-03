import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SKILLS_DIR = path.join(ROOT, 'skills');

const errors = [];
const fail = (msg) => errors.push(msg);

// 1. Validate registry.json & marketplace.json parity
const registry = JSON.parse(fs.readFileSync(path.join(ROOT, 'registry.json'), 'utf8'));
const marketplace = JSON.parse(fs.readFileSync(path.join(ROOT, '.claude-plugin', 'marketplace.json'), 'utf8'));

for (const key of ['name', 'repository', 'showcaseUrl', 'entrypoints', 'cdnAssets', 'archetypes', 'components', 'templates', 'handcraftedProtocol', 'skills']) {
  if (!(key in registry)) fail(`registry.json missing key: ${key}`);
}

// Verify all static material files exist
for (const tpl of registry.templates || []) {
  if (!fs.existsSync(path.join(ROOT, tpl))) fail(`Missing template: ${tpl}`);
}
if (registry.handcraftedProtocol && !fs.existsSync(path.join(ROOT, registry.handcraftedProtocol))) {
  fail(`Missing protocol: ${registry.handcraftedProtocol}`);
}
for (const ep of Object.values(registry.entrypoints || {})) {
  if (typeof ep === 'string' && !ep.startsWith('http') && !fs.existsSync(path.join(ROOT, ep))) {
    fail(`Missing entrypoint: ${ep}`);
  }
}

const diskSkills = fs.readdirSync(SKILLS_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

const regSkills = (registry.skills || []).map((s) => s.name).sort();
const mktSkills = ((marketplace.plugins?.[0]?.skills) || []).map((p) => p.replace(/^\.\/skills\//, '')).sort();

if (JSON.stringify(diskSkills) !== JSON.stringify(regSkills)) {
  fail(`Parity mismatch disk(${diskSkills.length}) vs registry(${regSkills.length})`);
}
if (JSON.stringify(diskSkills) !== JSON.stringify(mktSkills)) {
  fail(`Parity mismatch disk(${diskSkills.length}) vs marketplace(${mktSkills.length})`);
}

// 2. Validate SKILL.md frontmatter
for (const name of diskSkills) {
  const mdPath = path.join(SKILLS_DIR, name, 'SKILL.md');
  if (!fs.existsSync(mdPath)) {
    fail(`Missing SKILL.md in skills/${name}`);
    continue;
  }
  const md = fs.readFileSync(mdPath, 'utf8');
  const fm = md.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) {
    fail(`Missing YAML frontmatter in skills/${name}/SKILL.md`);
    continue;
  }
  const nameMatch = fm[1].match(/^name:\s*(.+)$/m);
  const descMatch = fm[1].match(/^description:\s*(.+)$/m);
  if (!nameMatch || nameMatch[1].trim().replace(/^["']|["']$/g, '') !== name) {
    fail(`YAML name mismatch in skills/${name}/SKILL.md`);
  }
  if (!descMatch || descMatch[1].trim().length < 15) {
    fail(`Invalid or short YAML description in skills/${name}/SKILL.md`);
  }
}

// 3. Validate index, guides, broken relative links, secrets & hardcoded machine paths
const TEXT_EXT = new Set(['.md', '.txt', '.json', '.js', '.mjs', '.py', '.sh', '.ps1', '.css', '.html', '.svg', '.yml', '.yaml']);
const absPathRe = /(\/Users\/(?!name\b)[A-Za-z0-9._-]+|file:\/\/\/(?:Users|home\/(?!x\b)|[CcDd]:\/)|[CcDd]:\\Users\\)/g;
const secretRe = /(AIza[0-9A-Za-z_-]{20,}|sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY-----)/g;

let relCount = 0;
let brokenLinks = 0;
let absHits = 0;
let secretHits = 0;

if (fs.existsSync(path.join(SKILLS_DIR, 'image-to-video', 'config.json'))) {
  fail('Private config.json must not exist in skills/image-to-video/');
}

function scan(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === '.git' || ent.name === 'node_modules' || ent.name === '__pycache__') continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      scan(full);
      continue;
    }
    const ext = path.extname(ent.name).toLowerCase();
    if (!TEXT_EXT.has(ext)) continue;
    const txt = fs.readFileSync(full, 'utf8');
    const rel = path.relative(ROOT, full);

    if (rel !== 'scripts/validate_repo.mjs') {
      const mAbs = txt.match(absPathRe);
      if (mAbs) {
        absHits += mAbs.length;
        fail(`Hardcoded local path in ${rel}: ${mAbs.slice(0, 2).join(', ')}`);
      }
      const mSec = txt.match(secretRe);
      if (mSec) {
        secretHits += mSec.length;
        fail(`Potential secret in ${rel}`);
      }
    }

    if (ext === '.md') {
      const matches = [...txt.matchAll(/\]\((\.\.?\/[^)#\s]+)(#[^)]*)?\)/g)];
      for (const m of matches) {
        relCount++;
        const target = path.resolve(path.dirname(full), m[1]);
        if (!target.startsWith(ROOT + path.sep) && target !== ROOT || !fs.existsSync(target)) {
          brokenLinks++;
          fail(`Broken relative link in ${rel}: ${m[1]}`);
        }
      }
    }
  }
}
scan(ROOT);

if (errors.length) {
  console.error('VALIDATE_FAILED:\n' + errors.map((e) => ` - ${e}`).join('\n'));
  process.exit(1);
}

console.log(`VALIDATE_OK skills=${diskSkills.length} templates=${registry.templates.length} archetypes=${registry.archetypes.length} rel=${relCount} broken=${brokenLinks} abs=${absHits} secrets=${secretHits}`);
