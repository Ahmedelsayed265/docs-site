// Picture of the open phone menu. tools/qa/bare.py must run on 8767.   node docs-site/scripts/shots-menu.mjs port
import { start, zz } from '../../tools/qa/lib.mjs'; import fs from 'node:fs';
const { c, ev, go, errs, end } = await start(+process.argv[2], 390, 844);
await go('http://127.0.0.1:8767/?demo=rewaq&lang=ar&home=start&s.season_name=none&s.extras_popup_delay=60', 2000);
await ev(`document.querySelector('[data-open="menu-drawer"]').click()`); await zz(3500);
const r = await c('Page.captureScreenshot', { format: 'webp', quality: 82, clip: { x: 0, y: 0, width: 390, height: 844, scale: 1.6 } }); fs.writeFileSync('docs-site/public/shots/page-menu.webp', Buffer.from(r.data, 'base64'));
console.log(errs.join('|') || 'menu ok'); end();
