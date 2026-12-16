#!/usr/bin/env node
// Build del sito Aura: nessuna dipendenza, solo Node.js (>= 18).
//
//   node build.mjs          genera le pagine HTML, il CSS e la sitemap
//
// Sorgenti:
//   _src/pages/**.mjs       una pagina per file (export `page` e `render`)
//   _src/partials/          layout comune (head, navbar, menu, footer)
//   _src/components/        componenti riutilizzabili
//   _src/data/              testi e link condivisi
//   _src/styles/            CSS sorgente, unito in assets/css/aura.css
//
// I file generati (*.html, assets/css/*.css, sitemap.xml) NON vanno modificati a mano.

import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { layout } from './_src/partials/layout.mjs';
import { usedIcons } from './_src/lib/html.mjs';
import { site } from './_src/data/site.mjs';
import { shapesCss } from './_src/lib/shapes.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const SRC = join(ROOT, '_src');
const BANNER = '<!-- File generato da build.mjs: modifica i sorgenti in _src/ e poi esegui `npm run build`. -->\n';

// Icone usate solo dal JavaScript (cambiano a runtime).
const RUNTIME_ICONS = ['check', 'content_copy', 'error', 'progress_activity', 'check_circle'];

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

async function write(path, content) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, content);
}

const hash = (s) => createHash('sha256').update(s).digest('hex').slice(0, 8);

// 1. CSS: unisce i file di _src/styles/ (in ordine alfabetico) + le forme generate.
async function buildCss() {
  const dir = join(SRC, 'styles');
  const files = (await readdir(dir)).filter((f) => f.endsWith('.css')).sort();
  const shared = [];
  const outputs = {};
  for (const f of files) {
    const css = await readFile(join(dir, f), 'utf8');
    // I file che iniziano con "page-" diventano fogli di stile separati.
    if (f.startsWith('page-')) outputs[f.replace(/^page-/, '')] = css;
    else shared.push(`/* ${f} */\n${css}`);
  }
  shared.push(`/* forme espressive (generate) */\n${shapesCss()}`);
  outputs['aura.css'] = shared.join('\n\n');
  const header = '/* File generato da build.mjs: modifica _src/styles/ e poi esegui `npm run build`. */\n';
  for (const [name, css] of Object.entries(outputs)) {
    await write(join(ROOT, 'assets/css', name), header + css);
  }
}

// 2. Versioni degli asset per invalidare la cache del browser.
const versions = new Map();
async function assetUrl(path) {
  if (!versions.has(path)) {
    const content = await readFile(join(ROOT, path.replace(/^\//, '')));
    versions.set(path, hash(content));
  }
  return `${path}?v=${versions.get(path)}`;
}

async function main() {
  await buildCss();

  const pageFiles = (await walk(join(SRC, 'pages'))).filter((f) => f.endsWith('.mjs')).sort();
  const rendered = [];

  for (const file of pageFiles) {
    const mod = await import(pathToFileURL(file).href);
    const { page, render } = mod;
    if (!page?.output) throw new Error(`${relative(ROOT, file)}: manca page.output`);
    page.url ??= '/' + page.output.replace(/(^|\/)index\.html$/, '$1');

    // Pre-calcola gli URL versionati usati dalla pagina.
    const assets = ['/assets/css/aura.css', '/assets/js/app.js', ...(page.styles || []), ...(page.scripts || [])];
    const map = {};
    for (const a of assets) map[a] = a.startsWith('http') ? a : await assetUrl(a);
    const ctx = { assetUrl: (p) => map[p] ?? p };

    const body = render(ctx);
    const out = page.standalone ? body : layout(page, body, ctx);
    rendered.push({ page, out });
  }

  // 3. Font delle icone: scarica solo i simboli effettivamente usati.
  const names = [...new Set([...usedIcons, ...RUNTIME_ICONS])].sort();
  const iconFont = `https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,400,0..1,0&icon_names=${names.join(',')}&display=block`;

  for (const { page, out } of rendered) {
    const finalHtml = out.replace('<!DOCTYPE html>', '<!DOCTYPE html>\n' + BANNER.trim()).replaceAll('%%ICON_FONT%%', iconFont.replaceAll('&', '&amp;'));
    await write(join(ROOT, page.output), tidy(finalHtml));
    console.log('  ✓', page.output);
  }

  // 4. Sitemap.
  const today = new Date().toISOString().slice(0, 10);
  const urls = rendered
    .filter(({ page }) => page.sitemap)
    .map(({ page }) => `  <url>\n    <loc>${site.url}${page.url}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`);
  await write(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
  console.log(`  ✓ sitemap.xml (${urls.length} pagine)`);
  console.log(`  ✓ ${names.length} icone Material Symbols`);
}

// Rimuove righe vuote multiple e spazi a fine riga, per un HTML leggibile.
function tidy(s) {
  return s.replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
