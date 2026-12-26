import data from './data/index.json'; import { FLAT } from './guides.js';
/* Arabic letters written in different ways are treated as one: أإآ ا, ة ه, ى ي, and marks are dropped */
export const norm = (s) => String(s).toLowerCase().replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const SAME = [['بانر', 'بنر', 'سلايدر', 'بنرات'], ['هيدر', 'راس', 'القائمه'], ['فوتر', 'تذييل'], ['لوقو', 'لوجو', 'شعار'], ['لون', 'الوان'], ['تقسيط', 'تابي', 'تمارا'], ['خصم', 'تخفيض', 'كوبون', 'كود', 'عرض'], ['خط', 'خطوط', 'فونت'], ['كرت', 'كارت', 'بطاقه'], ['مقاس', 'مقاسات'], ['سله', 'السله'], ['دارك', 'داكن', 'ليلي'], ['ستوري', 'قصص'], ['ضريبه', 'سجل', 'توثيق']];
let docs = null;
export async function prepare() {
  if (docs) return docs; const [{ default: guides }, { default: groups }, { default: secs }] = await Promise.all([import('./data/guides.json'), import('./data/groups.json'), import('./data/sections.json')]);
  const add = (kind, title, to, sub, body = '', boost = 0) => ({ kind, title, to, sub, t: norm(title), b: norm(`${sub} ${body}`), boost }); docs = [];
  FLAT.forEach((g) => { const x = guides[g.id] || { heads: [], text: '' }; docs.push(add('دليل', g.name, '/guides/' + g.id, g.text, x.text, 6)); x.heads.forEach((h) => docs.push(add('دليل', h, `/guides/${g.id}#${slug(h)}`, g.name, '', 2))); });
  data.sections.forEach((s) => docs.push(add('قسم', s.name, '/sections/' + s.id, s.what, `${s.en} ${s.id}`, 5)));
  groups.forEach((g) => { docs.push(add('إعدادات', g.name, '/settings/' + g.id, 'مجموعة إعدادات', g.en, 3)); g.settings.forEach((s) => docs.push(add('إعداد', s.label, `/settings/${g.id}#s-${s.id}`, g.name, `${s.info || ''} ${s.en} ${(s.options || []).map((o) => o[1]).join(' ')} ${(s.settings || []).map((k) => k.label).join(' ')}`))); });
  secs.list.forEach((s) => s.settings.filter((x) => !['eyebrow', 'title', 'subtitle', 'heading_align', 'sample'].includes(x.id)).forEach((x) => docs.push(add('إعداد', x.label, `/sections/${s.id}#s-${x.id}`, 'قسم ' + s.name, `${x.info || ''} ${x.en}`, -2))));
  return docs;
}
export const slug = (s) => String(s).trim().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
export function search(q) {
  const words = norm(q).split(' ').filter(Boolean); if (!words.length || !docs) return [];
  const sets = words.map((w) => [w, ...(SAME.find((g) => g.some((x) => x === w || 'ال' + x === w)) || []).filter((x) => x !== w)]); const out = [];
  for (const d of docs) { let score = d.boost, ok = true; for (const set of sets) { let best = 0; set.forEach((w, i) => { const k = i ? .55 : 1; if (d.t === w || d.t === 'ال' + w) best = Math.max(best, 40 * k); else if (d.t.startsWith(w)) best = Math.max(best, 26 * k); else if (d.t.includes(' ' + w) || d.t.includes('ال' + w)) best = Math.max(best, 22 * k); else if (d.t.includes(w)) best = Math.max(best, 14 * k); else if (d.b.includes(w)) best = Math.max(best, 6 * k); }); if (!best) { ok = false; break; } score += best; } if (ok) out.push([score, d]); }
  return out.sort((a, b) => b[0] - a[0]).slice(0, 24).map((x) => x[1]);
}
