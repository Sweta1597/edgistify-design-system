#!/usr/bin/env node
/* Keeps the three layers apart.

     core   tokens, colour, type, space, motion, shared icons, shared components
     web    the website only (marketing kit, kraft art, AI chat icon)
     app    the product apps only (nav: tile rail, panel, flyout)

   The website takes core + web; the apps take core + app. That only holds if
   the layers never reach into each other, so this fails the build when:

     - anything in core imports from web/ or app/  (core must stand alone)
     - web imports from app/, or app imports from web/
     - a ./core/*, ./web/* or ./app/* export in package.json points outside
       the layer it names

   It reads relative imports, CSS @imports and @edgistify/design-system/...
   specifiers (resolved through the exports map, old flat aliases included). */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const LAYERS = ['core', 'web', 'app'];
const ALLOWED = { core: ['core'], web: ['core', 'web'], app: ['core', 'app'] };
const EXT = new Set(['.js', '.jsx', '.mjs', '.ts', '.tsx', '.css']);
const PKG_NAME = '@edgistify/design-system';
const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));

const layerOf = (abs) => {
  const top = relative(ROOT, abs).split(/[\\/]/)[0];
  return LAYERS.includes(top) ? top : null;
};
const targetsOf = (v) => (typeof v === 'string' ? [v] : Object.values(v).flatMap(targetsOf));

/* @edgistify/design-system/<sub> -> file(s) on disk, through the exports map. */
function resolvePkg(spec) {
  const sub = '.' + spec.slice(PKG_NAME.length);
  if (pkg.exports[sub]) return targetsOf(pkg.exports[sub]);
  for (const [k, v] of Object.entries(pkg.exports)) {
    if (!k.includes('*')) continue;
    const [pre, post] = k.split('*');
    if (sub.startsWith(pre) && sub.endsWith(post))
      return targetsOf(v).map((t) => t.replace('*', sub.slice(pre.length, sub.length - post.length)));
  }
  return [];
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name.startsWith('.')) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (EXT.has(extname(name))) out.push(full);
  }
  return out;
}

const SPEC = [
  /\bfrom\s*['"]([^'"]+)['"]/g,
  /(?<!@)\bimport\s*\(?\s*['"]([^'"]+)['"]/g,
  /@import\s+(?:url\()?\s*['"]([^'"]+)['"]/g,
];

let errors = 0, checked = 0;
const fail = (msg) => { console.error(`  error  ${msg}`); errors++; };

for (const layer of LAYERS) {
  for (const file of walk(join(ROOT, layer))) {
    const src = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const re of SPEC) {
      for (const [, spec] of src.matchAll(re)) {
        let targets = [];
        if (spec.startsWith('.')) targets = [resolve(dirname(file), spec)];
        else if (spec.startsWith(PKG_NAME + '/')) targets = resolvePkg(spec).map((t) => join(ROOT, t));
        else continue;
        checked++;
        for (const t of targets) {
          const to = layerOf(t);
          if (to && !ALLOWED[layer].includes(to))
            fail(`${relative(ROOT, file)} imports "${spec}" — ${layer} may not use ${to}`);
        }
      }
    }
  }
}

for (const [key, v] of Object.entries(pkg.exports)) {
  const named = key.match(/^\.\/(core|web|app)(?:[/.]|$)/)?.[1];
  if (!named) continue;
  for (const t of targetsOf(v))
    if (layerOf(join(ROOT, t)) !== named) fail(`package.json export "${key}" points outside ${named}/: ${t}`);
}

console.log(`layers: ${checked} imports checked across core, web, app — ${errors} error(s)`);
process.exit(errors ? 1 : 0);
