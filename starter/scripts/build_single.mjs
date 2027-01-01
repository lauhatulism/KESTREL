// node scripts/build_single.mjs concept-name-v1.html : one file that opens with a double click, to show before anything goes online. Run after "npx vite build".
import fs from 'node:fs'; import path from 'node:path';
const out = process.argv[2]; if (!out) throw new Error('give the output file name'); if (fs.existsSync(out)) throw new Error(out + ' exists: use the next version number');
const TYPE = { webp: 'image/webp', svg: 'image/svg+xml', woff2: 'font/woff2', woff: 'font/woff', png: 'image/png', jpg: 'image/jpeg' }, read = f => fs.readFileSync('dist' + f, 'utf8');
const data = f => `data:${TYPE[path.extname(f).slice(1)]};base64,${fs.readFileSync(f).toString('base64')}`;
let js = '', css = '', html = fs.readFileSync('dist/index.html', 'utf8').replace(/<link rel="(?:module)?preload"[^>]*>/g, '')
  .replace(/<link rel="stylesheet"[^>]*href="(\/[^"]+)"[^>]*>/g, (_, u) => { css += read(u); return ''; })
  .replace(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g, (_, u) => { js += read(u); return ''; });
// pictures whose address is put together while the page runs (/img/pot-${name}.webp) are looked up in a table
const images = Object.fromEntries(fs.readdirSync('dist/img').map(f => ['/img/' + f, data('dist/img/' + f)]));
js = js.replace(/`(\/img\/[^`]*\$\{[^`]*)`/g, '(window.__IMG[`$1`])').replace(/<\/script/g, '<\\/script');
const inline = s => s.replace(/\/(?:img|assets)\/[\w\-.]+\.(?:webp|svg|woff2?|png|jpg)/g, m => fs.existsSync('dist' + m) ? data('dist' + m) : m);
const set = s => fs.readdirSync(`dist/film/${s}`).filter(f => f.endsWith('.webp')).sort().map(f => data(`dist/film/${s}/${f}`));
html = inline(html).replace('</head>', () => `<style>${inline(css)}</style></head>`)
  .replace('</body>', () => `<script>window.__IMG=${JSON.stringify(images)};window.__FILM=${JSON.stringify({ w: set('w'), t: set('t') })}</script>\n<script type="module">${js}</script>\n</body>`);
fs.writeFileSync(out, html); console.log(out, (html.length / 1048576).toFixed(1) + ' MB');
