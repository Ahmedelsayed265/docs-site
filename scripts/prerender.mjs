// After the build: every page is written as real HTML, so it opens fast and search engines can read it.
import { build } from 'vite'; import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
await build({ logLevel: 'error', build: { ssr: 'src/server.jsx', outDir: '.ssr', emptyOutDir: true, copyPublicDir: false } });
const { render, routes } = await import(pathToFileURL(path.resolve('.ssr/server.js')).href), page = fs.readFileSync('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const fill = (r, url) => page.replace('<div id="root">', `<div id="root" data-page="${url}">`).replace('<!--app-->', () => r.html).replace(/<title>.*?<\/title>/, () => `<title>${esc(r.title)}</title>`).replace(/(name="description" content=")[^"]*/, (_, a) => a + esc(r.desc));
for (const url of routes) { const f = path.join('dist', url, 'index.html'); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, fill(await render(url), url)); }
fs.writeFileSync('dist/404.html', fill({ ...(await render('/404')), title: 'ما لقينا هالصفحة | دليل ثيم رِواق', desc: '' }, '404'));
console.log(routes.length, 'pages written');
