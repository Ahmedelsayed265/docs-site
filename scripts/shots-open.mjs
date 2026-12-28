// Pictures of the opening ideas, the clear header and the journal. Needs preview/server.py on 8144.
// node docs-site/scripts/shots-open.mjs port d|m|s   (s = the season picture and the light photo wall)
import { start, zz } from '../../tools/qa/lib.mjs'; import fs from 'node:fs';
const [, , port, k] = process.argv, m = k === 'm', W = m ? 390 : 1280, H = m ? 800 : 720, B = (process.env.BASE || 'http://127.0.0.1:8144') + '/?demo=rewaq&lang=ar&s.intro_on=false';
const { c, ev, errs, end } = await start(+port, W, H);
const HIDE = '.r-wa,.r-wachat,.r-totop,[data-totop],.r-dock,.r-toast,.r-intro,.r-wafloat,[data-wa-open]{display:none!important}';
let vh = H; const save = async (n) => { const r = await c('Page.captureScreenshot', { format: 'webp', quality: 80, clip: { x: 0, y: await ev('return scrollY'), width: W, height: vh, scale: 1 } }); fs.writeFileSync(`docs-site/public/shots/${n}.webp`, Buffer.from(r.data, 'base64')); };
const see = async (q, sel, share, names, head) => { errs.length = 0;
  await c('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: m ? 1.6 : 1, mobile: m }); await c('Page.navigate', { url: B + q }); await zz(2500);
  await ev(`const s=document.createElement('style');s.textContent=${JSON.stringify(HIDE + (head ? '' : '.r-header-wrap{visibility:hidden}'))};document.head.append(s);document.querySelectorAll('.r-op img,.r-sec-journal img').forEach(i=>i.loading='eager');const e=document.querySelector('${sel}');scrollTo({top:e.getBoundingClientRect().top+scrollY+innerHeight*${share},behavior:'instant'})`); await zz(1500); await ev(`const e=document.querySelector('${sel}');scrollTo({top:e.getBoundingClientRect().top+scrollY+innerHeight*${share},behavior:'instant'})`); await zz(1500); vh = head ? H : Math.min(H, await ev(`return document.querySelector('${sel}').getBoundingClientRect().bottom|0`));
  console.log(k, names[0], await ev(`const r=document.querySelector('${sel}').getBoundingClientRect();return [r.top|0,r.height|0].join()`)); for (const n of names) await save(n);
};
if (k === 's') { await see('&home=year&s.announce_fx=snow&s.announce_edge=candy&s.extras_popup_delay=60', '.r-header-wrap', 0, ['page-season'], true); await see('&home=op-wall', '.r-op', 0, ['page-op-wall']); console.log(errs.join('|')); await end(); }
if (!m) { await see('&home=op-expand', '.r-op', .1, ['page-op-expand']); await see('&home=op-wall', '.r-op', 0, ['page-op-wall']); await see('&home=op-fan', '.r-op', 0, ['page-op-fan']); await see('&home=op-index&s.header_transparent=true', '.r-header-wrap', 0, ['page-header-clear'], true); }
await see('&home=op-index', '.r-op', 0, m ? ['opening-m'] : ['opening-d', 'page-op-index']); await see('&home=live', '.r-sec-journal', -.03, ['journal-' + k]);
console.log(errs.join('|')); end();
