// Pictures of the gift section (some flowers picked) and of the SKU line with a tag (from the live store, where the tag is set). tools/qa/bare.py must run on 8767.
// node docs-site/scripts/shots-gift.mjs port d|m
import { start, zz } from '../../tools/qa/lib.mjs'; import fs from 'node:fs';
const [, , port, k] = process.argv, m = k === 'm', W = m ? 390 : 1366, H = m ? 1900 : 1300, B = 'http://127.0.0.1:8767', Q = 'demo=rewaq&lang=ar&s.extras_popup_delay=60&s.season_name=none';
const { c, ev, go, errs, end } = await start(+port, W, H);
const quiet = () => ev(`const s=document.createElement('style');s.textContent='.r-wa,.r-wachat,.r-totop,[data-totop],.r-dock,.r-toast,.r-intro,.r-wafloat,[data-wa-open],.r-popup,.r-flakes,.r-snow,[class*=r-fall],.r-header-wrap{display:none!important}';document.head.append(s)`);
const save = async (n, b, scale) => { const r = await c('Page.captureScreenshot', { format: 'webp', quality: 82, clip: { ...b, scale } }); fs.writeFileSync(`docs-site/public/shots/${n}.webp`, Buffer.from(r.data, 'base64')); console.log(n, JSON.stringify(b)); };
const box = (sel) => ev(`const r=document.querySelector('${sel}').getBoundingClientRect();return {x:0,y:Math.round(r.top+scrollY),width:innerWidth,height:Math.round(Math.min(r.height,${m ? 1500 : 1250}))}`);
await go(`${B}/?${Q}&home=none`, 2500); await quiet();
await ev(`const x=document.querySelector('[data-bqt]');for(let i=0;i<4;i++){scrollTo({top:x.closest('.r-section').getBoundingClientRect().top+scrollY,behavior:'instant'});await new Promise(r=>setTimeout(r,350))}const f=[...x.querySelectorAll('[data-kind=flower]')],e=[...x.querySelectorAll('[data-kind=extra]')];for(const l of [f[0],f[1],f[3],f[0],f[2],f[1],f[0],e[0],e[2]])l.querySelector('.r-bqt__qty [data-plus]').click();x.querySelectorAll('img').forEach(i=>i.loading='eager')`);
await ev(`await Promise.all([...document.querySelectorAll('[data-bqt] img')].map(i=>i.decode().catch(()=>0)))`); await zz(1500);
// the phone picture shows the row of products, the bouquet, the summary and the button; it has to fit in the window, or the browser repeats the page
if (m) { await ev(`const r=document.querySelector('.r-bqt').getBoundingClientRect();scrollTo({top:scrollY+r.top-24,behavior:'instant'})`); await zz(900); }
else { await ev(`scrollTo({top:document.querySelector('.r-section:has([data-bqt])').getBoundingClientRect().top+scrollY,behavior:'instant'})`); await zz(900); }
await save('bouquet-' + k, m ? { x: 0, y: await ev('return scrollY'), width: 390, height: Math.min(1880, await ev(`return Math.round(document.querySelector('.r-bqt').getBoundingClientRect().height)`) + 48) } : await box('.r-section:has([data-bqt])'), m ? 1.6 : 1280 / 1366);
if (!m) { await c('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false }); await go(encodeURI('https://jvahjq.zid.store/products/دلة-نحاس-قصيمية'), 3500); await quiet();
  const b = await ev(`const a=document.querySelector('.r-pdp__intro').getBoundingClientRect();return {x:Math.max(0,a.left-24),y:Math.max(0,a.top+scrollY-24),width:Math.min(a.width+48,1280),height:Math.min(a.height+48,420)}`); await save('page-tags', b, 1.5); }
console.log(errs.join('|') || 'no errors'); end();
