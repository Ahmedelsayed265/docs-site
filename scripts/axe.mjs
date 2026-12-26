// Accessibility rules on the main pages (AXE = path of axe.min.js): node docs-site/scripts/axe.mjs port width dark(0|1)
import { readFileSync } from 'node:fs'; import { start, zz } from '../../tools/qa/lib.mjs'; const [, , port, w, dark] = process.argv, { c, ev, end } = await start(+port, +w, 860), code = readFileSync(process.env.AXE, 'utf8');
for (const u of ['/', '/guides/quick-start/', '/guides/colors/', '/guides/launch/', '/sections/', '/sections/box/', '/settings/cards/', '/planner/']) {
  await c('Page.navigate', { url: 'http://localhost:4173' + u }); await zz(1100); await ev(`document.documentElement.dataset.theme='${+dark ? 'dark' : 'light'}'`); await zz(250); await c('Runtime.evaluate', { expression: code });
  const r = await ev(`const r=await axe.run(document,{resultTypes:['violations'],runOnly:['wcag2a','wcag2aa','best-practice']});return r.violations.map(v=>v.id+' x'+v.nodes.length+' '+v.nodes.slice(0,3).map(n=>n.target.join(' ')+' '+(n.any[0]||n.all[0]||n.none[0]||{message:''}).message.slice(0,130)).join(' || '))`); console.log(w, dark, u, Array.isArray(r) ? r.length ? '\n   ' + r.join('\n   ') : 'clean' : r);
}
end();
