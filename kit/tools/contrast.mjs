#!/usr/bin/env node
// Checks every palette option in ../theme/palettes.json against WCAG 2.x contrast rules.
// Usage: node kit/tools/contrast.mjs [--table]   (exit code 1 on any failure)
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const { options } = JSON.parse(readFileSync(join(here, '../theme/palettes.json'), 'utf8'));

function parse(c) {
  c = c.trim();
  let m = c.match(/^#([0-9a-f]{6})([0-9a-f]{2})?$/i);
  if (m) { const n = parseInt(m[1], 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255, m[2] ? parseInt(m[2], 16) / 255 : 1]; }
  m = c.match(/^rgba?\(([^)]+)\)$/i);
  if (m) { const p = m[1].split(',').map(s => parseFloat(s)); return [p[0], p[1], p[2], p[3] ?? 1]; }
  throw new Error('bad colour ' + c);
}
const over = (fg, bg) => { const a = fg[3]; return [0, 1, 2].map(i => fg[i] * a + bg[i] * (1 - a)).concat(1); };
const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
export function ratio(fg, bg) {
  const B = parse(bg); const F = over(parse(fg), B);
  const [a, b] = [lum(F), lum(B)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
}

// [foreground key, background key, minimum, why]
const RULES = [
  ['label', 'bg', 7, 'body text'], ['label', 'surface', 7, 'text on cells'], ['label2', 'bg', 4.5, 'secondary text'],
  ['label2', 'surface', 4.5, 'secondary on cells'], ['tintText', 'bg', 4.5, 'gold/tint text'], ['tintText', 'surface', 4.5, 'tint text on cells'],
  ['onTint', 'tint', 4.5, 'label on filled button'], ['gain', 'surface', 4.5, 'gain price'], ['loss', 'surface', 4.5, 'loss price'],
  ['danger', 'surface', 4.5, 'destructive text'], ['tint', 'bg', 3, 'tint as icon/fill (non-text)'], ['label3', 'surface', 1.6, 'placeholder (decorative)'],
];

let fail = 0; const rows = [];
for (const [id, opt] of Object.entries(options)) {
  for (const scheme of ['light', 'dark']) {
    const c = opt[scheme];
    for (const [f, b, min, why] of RULES) {
      const r = ratio(c[f], c[b]); const ok = r >= min; const excused = !ok && opt.exceptions && opt.exceptions[`${f}/${b}`];
      if (!ok && !excused) fail++;
      rows.push(`${ok ? 'ok  ' : excused ? 'FLAG' : 'FAIL'} ${id.padEnd(15)} ${scheme.padEnd(5)} ${f.padEnd(8)} on ${b.padEnd(8)} ${r.toFixed(2).padStart(5)} (min ${min}, ${why})`);
    }
  }
}
if (process.argv.includes('--table') || fail) console.log(rows.filter(r => process.argv.includes('--table') || !r.startsWith('ok')).join('\n'));
console.log(fail ? `\n${fail} contrast failure(s)` : `all ${rows.length} contrast checks pass`);
process.exit(fail ? 1 : 0);
