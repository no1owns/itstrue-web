// Fails if a withdrawn photograph (scripts/withdrawn-media.json) is reintroduced:
//  - a file with the same SHA-256 outside the two legacy paths that already sit
//    in public/photos (those are never published; the prune step removes them),
//  - a source, content, style, script or page file that refers to a withdrawn
//    file name,
//  - a built file (dist/) that is a withdrawn photograph or refers to one.
// Docs and this check's own data are allowed to name them.
import { createHash } from 'node:crypto';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cfg = JSON.parse(await readFile(path.join(root, 'scripts/withdrawn-media.json'), 'utf8'));
const legacy = new Set(cfg.legacyPaths);
const stems = cfg.files.map((f) => f.name.replace(/\.[^.]+$/, '').toLowerCase());
const sizes = new Set(cfg.files.map((f) => f.bytes));
const hashes = new Map(cfg.files.map((f) => [f.sha256, f.name]));
const TEXT = /\.(astro|ts|tsx|js|mjs|cjs|json|css|html|md|mdx|xml|txt|svg|csv|yml|yaml|webmanifest)$/i;
const SKIP_DIRS = new Set(['node_modules', '.git', '.astro']);
const problems = [];

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(full);
    else yield full;
  }
}

for (const top of ['src', 'public', 'scripts', 'tools', 'dist', 'docs']) {
  const dir = path.join(root, top);
  if (!(await stat(dir).catch(() => null))) continue;
  for await (const file of walk(dir)) {
    const rel = path.relative(root, file).split(path.sep).join('/');
    const info = await stat(file);
    if (sizes.has(info.size) && !legacy.has(rel)) {
      const sha = createHash('sha256')
        .update(await readFile(file))
        .digest('hex');
      if (hashes.has(sha)) problems.push(`${rel} is the withdrawn photograph ${hashes.get(sha)}`);
    }
    if (top === 'dist' && legacy.has(rel.replace(/^dist\//, 'public/'))) problems.push(`${rel} was published`);
    // name references: allowed in docs and in this check's own files
    if (top === 'docs' || rel.startsWith('scripts/withdrawn-media') || rel === 'scripts/check-withdrawn.mjs') continue;
    if (rel === 'tools/images/build.mjs' || !TEXT.test(file) || info.size > 5_000_000) continue;
    const text = (await readFile(file, 'utf8')).toLowerCase();
    for (const stem of stems)
      if (text.includes(stem)) problems.push(`${rel} refers to the withdrawn photograph "${stem}"`);
  }
}

if (problems.length) {
  console.error(`Withdrawn media check failed:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`Withdrawn media OK (${cfg.files.length} excluded photographs, none referenced or published).`);
