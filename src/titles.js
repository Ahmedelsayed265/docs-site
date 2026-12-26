import data from './data/index.json'; import { FLAT } from './guides.js';
const T = 'دليل ثيم رِواق';
export function titles(url) {
  const [, a, b] = url.split('/');
  if (a === 'guides') { const g = FLAT.find((x) => x.id === b); if (g) return { title: `${g.name} | ${T}`, desc: g.text }; }
  if (a === 'sections' && b) { const s = data.sections.find((x) => x.id === b); if (s) return { title: `قسم ${s.name} | ${T}`, desc: s.what }; }
  if (a === 'settings' && b) { const g = data.groups.find((x) => x.id === b); if (g) return { title: `إعدادات ${g.name} | ${T}`, desc: `كل إعدادات «${g.name}» في ثيم رِواق مع القيمة الافتراضية وشرحها.` }; }
  if (a === 'sections') return { title: `الأقسام | ${T}`, desc: `${data.stats.sections} قسم للصفحة الرئيسية بالصور والشرح.` };
  if (a === 'settings') return { title: `الإعدادات | ${T}`, desc: 'مرجع كل إعدادات الثيم مجموعة مجموعة.' };
  if (a === 'planner') return { title: `رتّب صفحتك | ${T}`, desc: 'اختر نشاطك ويقترح لك الدليل ترتيب أقسام الصفحة الرئيسية.' };
  return { title: T, desc: 'مرجع التاجر لثيم رِواق على منصة زد: شرح كل قسم وكل إعداد بالصور، وأدلة خطوة بخطوة.' };
}
