// Pictures for the docs, taken from the theme's own local store (tools/qa/bare.py must be running on 8767).
// PAGE=year uses the New Year sample page, the only one with the section turn.
// node docs-site/scripts/shots.mjs port job    job = home-d | home-m | extra-d | extra-m | headers | footers | cards | palettes | pages
import { start, zz } from '../../tools/qa/lib.mjs'; import fs from 'node:fs'; import path from 'node:path';
const [, , port, job, only] = process.argv, B = 'http://127.0.0.1:8767', OUT = path.resolve('docs-site/public/shots'); fs.mkdirSync(OUT, { recursive: true });
const phone = job.endsWith('-m'), W = phone ? 390 : 1280, H = phone ? 844 : 800;
const { c, ev, go, end } = await start(+port, W, H); setTimeout(() => { console.log(job, 'TIMEOUT'); end(); }, 400000).unref();
const size = (h) => c('Emulation.setDeviceMetricsOverride', { width: W, height: h, deviceScaleFactor: 1, mobile: phone });
const QUIET = '.r-wa,.r-wachat,.r-totop,[data-totop],.r-dock,.r-toast,.preview_mode_alert,.r-intro,.r-wafloat,[data-wa-open]{display:none!important}';
const quiet = () => ev(`const s=document.createElement('style');s.textContent=${JSON.stringify(QUIET)};document.head.append(s)`);
const save = async (name, x, y, w, h, scale) => { const r = await c('Page.captureScreenshot', { format: 'webp', quality: 80, clip: { x, y, width: w, height: h, scale } }); if (!r.data) return console.log('no picture', name, JSON.stringify(r).slice(0, 120)); fs.writeFileSync(path.join(OUT, name + '.webp'), Buffer.from(r.data, 'base64')); };
const S = phone ? 1.6 : 1;

if (job.startsWith('home') || job.startsWith('extra')) {
  const map = {}; for (const f of fs.readdirSync('theme/sections').filter((f) => f.endsWith('.jinja'))) { const m = fs.readFileSync('theme/sections/' + f, 'utf8').match(/sec\(s, ?'([^']+)'/); map[(m ? m[1].split(' ')[0] : f.slice(0, -6))] = f.slice(0, -6); }
  const live = { film: .25, gateway: .75, stack: .45, chapter: .5, turn: .45 };   // scenes that play while scrolling: how far along to photograph them
  await size(H); if (job.startsWith('extra')) for (const s of ['rw-cof-01', 'rw-per-04', 'rw-aba-02', 'rw-dat-01']) await go(`${B}/products/${s}?demo=rewaq&lang=ar`, 900);   // so "recently viewed" has something to show
  await go(`${B}/?demo=rewaq&lang=ar&home=${process.env.PAGE || (job.startsWith('home') ? 'start' : 'docs')}&s.extras_popup_delay=60&s.season_name=none`, 3000); await quiet();
  const n = await ev(`window.__s=[...document.querySelectorAll('main > .r-section, main > section, main > div, main .r-spacer, main [data-recent] .r-section')];return __s.length`); const done = new Set();
  for (let i = 0; i < n; i++) {
    const key = await ev(`return (__s[${i}].className.match(/r-sec-([a-z0-9-]+)/)||[])[1]||(__s[${i}].matches('.r-spacer')?'spacer':'')`), id = key === 'spacer' ? 'spacer' : map[key]; if (!id || done.has(id) || (only && !only.split(',').includes(id))) continue; done.add(id);
    const scene = live[id] !== undefined; await size(scene ? H : (phone ? 1500 : 1300));
    await ev(`const e=__s[${i}];e.scrollIntoView({block:'start',behavior:'instant'});await new Promise(r=>setTimeout(r,500));const r=e.getBoundingClientRect();if(${scene})scrollTo({top:scrollY+r.top+Math.max(0,r.height-innerHeight)*${live[id] ?? 0}-(${id === 'chapter'}?(innerHeight-r.height)/2:0),behavior:'instant'});else scrollTo({top:scrollY+r.top-40,behavior:'instant'});document.querySelectorAll('.r-header-wrap').forEach(h=>h.style.visibility='hidden')`);
    await zz(id === 'walk' ? 3200 : phone ? 1500 : 1300);   // the curved gallery turns once first
    const b = await ev(`const r=__s[${i}].getBoundingClientRect();return {x:0,y:r.top,w:innerWidth,h:r.height,sy:scrollY,vh:innerHeight}`); if (!b || b.h < 8) { console.log('empty', id); continue; }
    const top = Math.max(0, b.y), h = Math.min(b.h - (top - b.y), b.vh - top); await save(`${id}-${phone ? 'm' : 'd'}`, 0, b.sy + top, W, Math.round(h), S);
  }
  console.log(job, 'pictures', done.size);
} else {
  const many = { headers: ['header_layout', ['classic', 'centered', 'split', 'searchbar', 'pill', 'drawer'], '/', 0, 560], footers: ['footer_layout', ['columns', 'centered', 'panel', 'gate', 'compact'], '/faqs', 'end', 700], cards: ['cards_style', ['classic', 'centered', 'boxed', 'retail', 'overlay', 'spec', 'arch', 'ticket', 'tag', 'side', 'pop', 'lift'], '/products', '[data-listing-grid]', 640], palettes: ['colors_palette', ['preset', 'joker', 'ivory', 'noir', 'ocean', 'rose', 'forest', 'sand', 'citrus'], '/products', '[data-listing-grid]', 560] }[job];
  if (many) for (const v of many[1]) {
    await size(H); await go(`${B}${many[2]}?demo=rewaq&lang=ar&home=start&s.season_name=none&s.${many[0]}=${v}`, 1200); await quiet();
    await ev(`const t=${JSON.stringify(many[3])};if(t==='end')scrollTo({top:document.body.scrollHeight,behavior:'instant'});else if(t)scrollTo({top:document.querySelector(t).getBoundingClientRect().top+scrollY-24,behavior:'instant'});if(t)document.querySelector('.r-header-wrap').style.visibility='hidden';await new Promise(r=>setTimeout(r,1500))`);
    const y = await ev(`const f=document.querySelector('.r-footer');return ${many[3] === 'end'}?scrollY+Math.max(0,f.getBoundingClientRect().top):scrollY`), h = await ev(`const f=document.querySelector('.r-footer');return ${many[3] === 'end'}?Math.min(innerHeight,f.getBoundingClientRect().bottom)-Math.max(0,f.getBoundingClientRect().top):${many[4]}`);
    await save(`${job.slice(0, -1)}-${v}`, 0, y, W, Math.round(h), .8);
  }
  else for (const [name, url, w, h] of [['page-home', '/?home=start', 1280, 800], ['page-home-m', '/?home=start', 390, 800], ['page-listing', '/products', 1280, 800], ['page-listing-m', '/products', 390, 800], ['page-product', '/products/rw-cof-01', 1280, 800], ['page-product-m', '/products/rw-cof-01', 390, 800], ['page-snow', '/products/rw-cof-01?s.season_name=new_year', 1280, 800], ...['ramadan', 'eid_adha', 'national', 'founding', 'white_friday', 'summer'].map((x) => [`tmp-${x}`, `/products?s.season_name=${x}&s.season_hello=true&s.announce_mode=static`, 390, 330]), ['page-cart', '/cart', 1280, 800], ['page-categories', '/categories', 1280, 800], ['page-dark', '/?home=start&dark=1', 1280, 800]]) {
    if (only && !only.split(',').includes(name)) continue;
    await c('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 }); await go(`${B}${url}${url.includes('?') ? '&' : '?'}demo=rewaq&lang=ar&s.extras_popup_delay=60${url.includes('season_name') ? '' : '&s.season_name=none'}`, 2500); await quiet(); if (name === 'page-dark') { await ev(`document.documentElement.dataset.theme='dark'`); await zz(800); }
    await save(name, 0, 0, w, h, w < 600 ? 1.6 : 1);
  }
  console.log(job, 'done');
}
end();
