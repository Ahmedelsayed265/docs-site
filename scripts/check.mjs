// Opens every page of the built docs: node docs-site/scripts/check.mjs port width part/parts   (vite preview must be running on 4173)
import { start, zz } from '../../tools/qa/lib.mjs'; import { routes } from '../.ssr/server.js';
const [, , port, w, part] = process.argv, [a, n] = part.split('/').map(Number), B = 'http://localhost:4173', { c, ev, errs, end } = await start(+port, +w, 900); let bad = 0, seen = 0;
for (const r of routes.filter((_, i) => i % n === a - 1)) {
  await c('Page.navigate', { url: B + r + (r === '/' ? '' : '/') }); for (let i = 0; i < 40; i++) { await zz(100); if (await ev(`return document.readyState==='complete'&&document.title.length>5&&!!document.querySelector('h1')`) === true) break; } await zz(250);
  const x = await ev(`document.querySelectorAll('img').forEach(i=>i.loading='eager');await new Promise(r=>setTimeout(r,350));const ids=[...document.querySelectorAll('[id]')].map(e=>e.id),links=[...document.querySelectorAll('main a[href]')].filter(a=>a.origin===location.origin).map(a=>a.pathname+a.hash);return {over:document.documentElement.scrollWidth-innerWidth,broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src),nopic:document.querySelectorAll('.nopic').length,dup:ids.filter((e,i)=>ids.indexOf(e)!==i),h1:document.querySelectorAll('h1').length,small:[...document.querySelectorAll('main button,main .btn,header button')].filter(e=>{const b=e.getBoundingClientRect();return b.width&&b.height<28}).length,links,hashes:links.filter(l=>l.split('#')[0].replace(/\\/$/,'')===location.pathname.replace(/\\/$/,'')&&l.includes('#')&&!document.getElementById(decodeURIComponent(l.split('#')[1])))}`);
  seen++; const lost = (x.links || []).filter((l) => !routes.includes(l.split('#')[0].replace(/\/$/, '') || '/')); delete x.links;
  if (await ev(`return !document.querySelector('header.top')`)) x.h1 = 'not our page';
  if (x.over > 0 || x.broken?.length || x.nopic || x.dup?.length || x.h1 !== 1 || x.small || x.hashes?.length || lost.length || errs.length || typeof x === 'string') { bad++; console.log(r, JSON.stringify(x), lost.join(' '), errs.splice(0).join(' | ')); }
}
console.log('seen', seen, 'with problems', bad); end();
