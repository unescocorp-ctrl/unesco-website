/** Production-only optimization of legacy public applications. Sources stay editable.
 * Keep script order, global names, strict-mode boundaries and CSS URL directories.
 * Do not wrap classic scripts: inline handlers and route files share their globals.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { transform } from 'esbuild';

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(appRoot, 'dist');
const report = [];
// Match checkout text on Windows and Linux for reproducible content hashes.
const readText = async file => (await readFile(file, 'utf8')).replace(/\r\n?/g, '\n');
const hash = data => createHash('sha256').update(data).digest('hex').slice(0, 12);
const bytes = data => Buffer.byteLength(data);
const size = data => ({ bytes: bytes(data), gzip: gzipSync(data, { level: 9 }).length });

export function isStrict(source) {
  let rest = source.replace(/^\uFEFF/, '').trimStart();
  while (/^(\/\/|\/\*)/.test(rest)) {
    rest = rest.replace(/^(?:\/\/[^\n]*(?:\n|$)|\/\*[\s\S]*?\*\/)\s*/, '');
  }
  return /^(?:'use strict'|"use strict")\s*(?:;|\r?\n|$)/.test(rest);
}

export async function minifyClassic(source, sourcefile) {
  return (await transform(source, {
    loader: 'js', sourcefile, target: ['es2020'], charset: 'utf8',
    minifyWhitespace: true, minifySyntax: true, minifyIdentifiers: false,
    legalComments: 'inline',
  })).code;
}

async function emit(folder, name, extension, data) {
  const filename = `${name}.${hash(data)}.${extension}`;
  await mkdir(folder, { recursive: true });
  await writeFile(path.join(folder, filename), data);
  return filename;
}

function localAsset(root, reference, expectedFolder) {
  if (!reference.startsWith(expectedFolder + '/') || /[\\#]|\.\./.test(reference)) {
    throw new Error(`Unexpected public asset path: ${reference}`);
  }
  return path.join(root, reference.split('?')[0]);
}

async function optimizeAi() {
  const root = path.join(dist, 'unesco-ai-auto');
  const index = path.join(root, 'index.html');
  let html = await readText(index);
  const scripts = [...html.matchAll(/<script\s+defer\s+src="([^"]+)"\s*><\/script>/g)];
  const styles = [...html.matchAll(/<link\s+rel="stylesheet"\s+href="([^"]+)"\s*>/g)];
  if (scripts.length !== 19 || styles.length !== 10) throw new Error('AI public entry changed: review the bundle inputs.');
  for (const matches of [scripts, styles]) {
    const block = html.slice(matches[0].index, matches.at(-1).index + matches.at(-1)[0].length);
    const remainder = matches.reduce((text, item) => text.replace(item[0], ''), block);
    if (remainder.trim()) throw new Error('Refuse to reorder non-contiguous public assets.');
  }
  const groups = [];
  let beforeJs = '';
  let beforeJsGzip = 0;
  for (const match of scripts) {
    const source = (await readText(localAsset(root, match[1], 'giao_dien'))).replace(/^\uFEFF/, '');
    if (/document\.currentScript|sourceMappingURL/.test(source)) throw new Error(`Review script URL semantics: ${match[1]}`);
    const strict = isStrict(source);
    if (!groups.length || groups.at(-1).strict !== strict) groups.push({ strict, sources: [], code: '' });
    const group = groups.at(-1);
    group.sources.push(match[1].split('?')[0]);
    group.code += '\n;\n' + source;
    beforeJs += source;
    beforeJsGzip += size(source).gzip;
  }
  const jsTags = [], files = [];
  let afterJs = '';
  for (const [i, group] of groups.entries()) {
    // A leading separator is not a directive prologue. Restore strict mode explicitly.
    const code = await minifyClassic((group.strict ? '"use strict";\n' : '') + group.code, `unesco-runtime-${i + 1}.js`);
    const name = await emit(path.join(root, 'giao_dien'), `unesco-runtime-${i + 1}`, 'js', code);
    jsTags.push(`<script defer src="giao_dien/${name}"></script>`);
    files.push({ path: `unesco-ai-auto/giao_dien/${name}`, sources: group.sources, strict: group.strict, ...size(code) });
    afterJs += code;
  }
  let css = '';
  let beforeCssGzip = 0;
  for (const match of styles) {
    const source = await readText(localAsset(root, match[1], 'giao_dien'));
    if (/@import\b|@charset\b/i.test(source)) throw new Error(`Review CSS import order: ${match[1]}`);
    css += '\n' + source;
    beforeCssGzip += size(source).gzip;
  }
  const minCss = (await transform(css, { loader: 'css', minify: true, charset: 'utf8', target: ['chrome100', 'firefox100', 'safari15.4'], legalComments: 'inline' })).code;
  const cssName = await emit(path.join(root, 'giao_dien'), 'unesco-ui', 'css', minCss);
  files.push({ path: `unesco-ai-auto/giao_dien/${cssName}`, sources: styles.map(s => s[1].split('?')[0]), ...size(minCss) });
  const replaceBlock = (text, matches, replacement) => text.replace(text.slice(matches[0].index, matches.at(-1).index + matches.at(-1)[0].length), replacement);
  // Script block follows styles, so replace it first while offsets are original.
  html = replaceBlock(html, scripts, jsTags.join('\n'));
  html = replaceBlock(html, styles, `<link rel="stylesheet" href="giao_dien/${cssName}">`);
  await writeFile(index, html);
  report.push({ app: 'unesco-ai-auto', requests: { before: scripts.length + styles.length, after: files.length }, javascript: { before: { ...size(beforeJs), gzip: beforeJsGzip }, after: { ...size(afterJs), gzip: files.filter(f => f.path.endsWith('.js')).reduce((sum, f) => sum + f.gzip, 0) } }, css: { before: { ...size(css), gzip: beforeCssGzip }, after: size(minCss) }, files });
}

// Preserve intrinsic image space after extracting JPEG data URIs. Without
// explicit dimensions, asynchronously loaded login artwork shifts the form.
function jpegDimensions(data) {
  if (data.readUInt16BE(0) !== 0xffd8) throw new Error('Expected a JPEG demo image');
  let offset = 2;
  while (offset + 9 < data.length) {
    if (data[offset] !== 0xff) throw new Error('Invalid JPEG marker');
    const marker = data[offset + 1];
    if ([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf].includes(marker)) {
      return { width: data.readUInt16BE(offset + 7), height: data.readUInt16BE(offset + 5) };
    }
    const length = data.readUInt16BE(offset + 2);
    if (length < 2) break;
    offset += 2 + length;
  }
  throw new Error('JPEG dimensions not found');
}

async function optimizeCrm() {
  const root = path.join(dist, 'salescrm', 'demo');
  const index = path.join(root, 'index.html');
  let html = await readText(index);
  const before = size(html);
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/g)];
  if (scripts.length !== 1 || scripts[0][1].trim()) throw new Error('SalesCRM public entry changed: review extraction.');
  const script = scripts[0], style = html.match(/<style>([\s\S]*?)<\/style>/);
  if (!style || style.index > script.index) throw new Error('SalesCRM stylesheet not found before runtime.');
  let js = script[2];
  const media = [], seen = new Map();
  for (const image of [...js.matchAll(/data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)/g)]) {
    if (seen.has(image[0])) continue;
    const data = Buffer.from(image[2], 'base64');
    const name = await emit(path.join(root, 'assets'), 'image', image[1] === 'jpeg' ? 'jpg' : image[1], data);
    const url = `assets/${name}`;
    if (image[1] !== 'jpeg') throw new Error('Review dimensions for a new demo image format');
    const dimensions = jpegDimensions(data);
    const property = `src:"${image[0]}"`;
    if (!js.includes(property)) throw new Error('Review extracted demo image property');
    js = js.replaceAll(property, `src:"${url}",width:${dimensions.width},height:${dimensions.height}`);
    seen.set(image[0], url);
    media.push({ path: `salescrm/demo/${url}`, bytes: data.length });
  }
  const minJs = await minifyClassic(js, 'salescrm-demo.js');
  const minCss = (await transform(':where(img[width][height]){height:auto}.side-robot{width:128px}\n' + style[1], { loader: 'css', minify: true, charset: 'utf8', legalComments: 'inline' })).code;
  const jsName = await emit(path.join(root, 'assets'), 'salescrm', 'js', minJs);
  const cssName = await emit(path.join(root, 'assets'), 'salescrm', 'css', minCss);
  // The original script is at the end of body. Deferred execution preserves DOM readiness.
  html = html.replace(script[0], `<script defer src="assets/${jsName}"></script>`);
  html = html.replace(style[0], `<link rel="stylesheet" href="assets/${cssName}">`);
  await writeFile(index, html);
  report.push({ app: 'salescrm/demo', html: { before, after: size(html) }, files: [{ path: `salescrm/demo/assets/${jsName}`, ...size(minJs) }, { path: `salescrm/demo/assets/${cssName}`, ...size(minCss) }, ...media] });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await optimizeAi();
  await optimizeCrm();
  await writeFile(path.join(dist, 'public-performance.json'), JSON.stringify({ version: 1, apps: report }, null, 2) + '\n');
  for (const app of report) console.log(`[public assets] ${app.app}: ${app.requests ? app.requests.before + ' → ' + app.requests.after + ' CSS/JS requests' : app.html.before.bytes + ' → ' + app.html.after.bytes + ' HTML bytes'}`);
}
