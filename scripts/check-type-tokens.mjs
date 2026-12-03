#!/usr/bin/env node
/**
 * Keeps the type library the only place a font size or a font family is decided.
 *
 *   node scripts/check-type-tokens.mjs            fail if a file has MORE violations than design/type-check-baseline.json
 *   node scripts/check-type-tokens.mjs --update   rewrite the baseline (after you removed violations, or on purpose)
 *   node scripts/check-type-tokens.mjs --list     print every violation
 *
 * A violation is a font size written as a number (CSS `font-size: 17px`, Tailwind `text-[17px]`, `text-[length:1.1rem]`, a
 * `fontSize: 17` style) or a font family named in a stylesheet or by an old utility (`font-serif`, `font-mono`, `font-ukraine`,
 * `font-sans`). Sizes belong to a `--step-*` / `.type-*` style and families to a role (`--font-heading|text|ui`, `font-heading|text|ui`).
 *
 * The site was written before the library, so today's violations are recorded in the baseline: this is a ratchet. A commit may
 * not add violations; every one you remove lowers the number (run --update to lock it in). Used by `npm run sync -- --check`.
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASELINE = path.join(root, 'design/type-check-baseline.json');
const args = new Set(process.argv.slice(2));

// Generated, mirrored or the place where the library itself is defined: not checked.
const SKIP = new Set([
  'public/css/style.min.css', 'public/css/normalize.css', 'public/css/satr-base.css', /* the root size is defined here, once */ 'public/css/satr-chrome.css', 'public/css/tokens.css',
  'public/css/type-scale.css', 'public/css/type-scale-static.css', 'public/css/type-styles.css',
  'src/styles/fonts.css', 'src/tokens/typography.generated.ts', 'src/tokens/colors.ts',
]);
const FAMILY_NAMES = /IBM Plex Mono|Noto Serif|e-Ukraine|Arial|Helvetica|system-ui|monospace|sans-serif|serif/i;

async function walk(dir, out = []) {
  for (const e of await readdir(path.join(root, dir), { withFileTypes: true })) {
    const rel = `${dir}/${e.name}`;
    if (e.isDirectory()) {
      if (['node_modules', 'handoff', 'assets', 'fonts', 'images', 'img', 'js', 'email', 'cdn-cgi'].includes(e.name)) continue;
      await walk(rel, out);
    } else out.push(rel);
  }
  return out;
}

const stripCss = (s) => s.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));

function scanCss(text) {
  const hits = [];
  const src = stripCss(text);
  const lines = src.split('\n');
  lines.forEach((line, i) => {
    for (const m of line.matchAll(/(^|[;{\s])font-size\s*:\s*([^;}]+)/g)) {
      const v = m[2].trim();
      if (!/var\(/.test(v) && /\d(\.\d+)?(px|rem)\b/.test(v)) hits.push({ rule: 'raw-font-size', line: i + 1, text: `font-size: ${v}` });
    }
    for (const m of line.matchAll(/(^|[;{\s])font-family\s*:\s*([^;}]+)/g)) {
      const v = m[2].replace(/var\([^()]*(\([^()]*\)[^()]*)*\)/g, '').trim();
      if (FAMILY_NAMES.test(v) && !/^inherit|^initial/.test(v)) hits.push({ rule: 'literal-family', line: i + 1, text: `font-family: ${m[2].trim().slice(0, 60)}` });
    }
  });
  return hits;
}

function scanTs(text) {
  const hits = [];
  text.split('\n').forEach((line, i) => {
    for (const m of line.matchAll(/\btext-\[(?:length:)?([^\]]+)\]/g)) {
      const v = m[1];
      if (!/var\(/.test(v) && /\d(\.\d+)?(px|rem)\b/.test(v)) hits.push({ rule: 'raw-text-size', line: i + 1, text: m[0] });
    }
    for (const m of line.matchAll(/(?<![\w-])font-(serif|mono|sans|ukraine)(?![\w-])/g)) hits.push({ rule: 'family-utility', line: i + 1, text: m[0] });
    for (const m of line.matchAll(/\bfontSize\s*:\s*([^,}\n]+)/g)) {
      if (!/var\(/.test(m[1])) hits.push({ rule: 'raw-fontSize-style', line: i + 1, text: `fontSize: ${m[1].trim().slice(0, 30)}` });
    }
  });
  return hits;
}

const files = [
  ...(await walk('public/css')).filter((f) => f.endsWith('.css')),
  ...(await walk('src')).filter((f) => /\.(css|tsx?)$/.test(f) && !/\.stories\.tsx?$|\.test\.tsx?$|\.d\.ts$/.test(f)),
].filter((f) => !SKIP.has(f));

const found = {};
for (const f of files) {
  const text = await readFile(path.join(root, f), 'utf8');
  const hits = f.endsWith('.css') ? scanCss(text) : scanTs(text);
  if (hits.length) found[f] = hits;
}
const counts = Object.fromEntries(Object.entries(found).map(([f, h]) => [f, h.length]).sort());
const total = Object.values(counts).reduce((a, b) => a + b, 0);

if (args.has('--list')) {
  for (const [f, hits] of Object.entries(found)) for (const h of hits) console.log(`${f}:${h.line}  ${h.rule}  ${h.text}`);
  console.log(`\n${total} violations in ${Object.keys(counts).length} files`);
  process.exit(0);
}
if (args.has('--update')) {
  await writeFile(BASELINE, JSON.stringify({ _note: 'Type-token violations allowed today, per file. A commit may not raise a number; lower them and run `node scripts/check-type-tokens.mjs --update`.', total, files: counts }, null, 2) + '\n');
  console.log(`baseline written: ${total} violations in ${Object.keys(counts).length} files`);
  process.exit(0);
}

let base = { files: {} };
try { base = JSON.parse(await readFile(BASELINE, 'utf8')); } catch { /* no baseline yet */ }
const worse = Object.entries(counts).filter(([f, n]) => n > (base.files[f] ?? 0));
if (worse.length) {
  console.log('FAIL type tokens: new font sizes / families written by hand. Use a --step-* or a .type-* style (design/typography.json), or a role (font-heading, font-text, font-ui):');
  for (const [f, n] of worse) {
    const was = base.files[f] ?? 0;
    console.log(`  ${f}: ${n} (was ${was})`);
    for (const h of found[f].slice(-(n - was))) console.log(`    line ${h.line}: ${h.rule}: ${h.text}`);
  }
  process.exit(1);
}
const better = Object.keys(base.files).reduce((a, f) => a + Math.max(0, base.files[f] - (counts[f] ?? 0)), 0);
console.log(`type tokens ok: ${total} hand-written sizes/families left in ${Object.keys(counts).length} files${better ? ` (${better} fewer than the baseline: run --update to lock it in)` : ''}`);
