import { useState } from 'react'; import { ChevronDown } from 'lucide-react';
const TYPE = { text: 'نص', textarea: 'نص متعدد الأسطر', richtext: 'نص منسّق', select: 'اختيار', color: 'لون', checkbox: 'تشغيل / إيقاف', image: 'صورة', video: 'فيديو', range: 'مؤشر', number: 'رقم', list: 'قائمة عناصر', fieldset: 'مجموعة', url: 'رابط', product: 'منتج', products: 'منتجات', category: 'تصنيف', category_products: 'منتجات تصنيف' };
const def = (s) => { if (s.def === undefined || s.def === null || Array.isArray(s.def)) return null; if (s.type === 'checkbox') return s.def ? 'شغّال' : 'موقوف'; if (s.options) return null; return s.type === 'image' || s.type === 'video' ? null : String(s.def) + (s.unit && !/^[a-z]/i.test(s.unit) ? ' ' + s.unit : s.unit || ''); };
function Row({ s, inner }) {
  const [open, set] = useState(false), d = def(s), many = s.options?.length > 14, kids = s.settings;
  return <li className="set" id={inner ? undefined : 's-' + s.id}><div className="set-h"><b>{s.label}</b><span className="type">{TYPE[s.type] || s.type}</span></div>
    {s.info && <p>{s.info}</p>}
    {s.options && <ul className="opts" aria-label="الاختيارات">{(many && !open ? s.options.filter((o, i) => i < 10 || o[0] === s.def).slice(0, 11) : s.options).map(([v, n]) => <li key={v} className={v === s.def ? 'def' : ''}>{n}{v === s.def && <small> الافتراضي</small>}</li>)}{many && <li className="more"><button type="button" onClick={() => set(!open)}>{open ? 'أقل' : `و${s.options.length - 10} غيرها`}</button></li>}</ul>}
    <dl>{d !== null && d !== '' && <div><dt>الافتراضي</dt><dd dir="auto">{s.type === 'color' && <i className="sw" style={{ background: s.def }} />}{d}</dd></div>}{s.min !== undefined && <div><dt>المدى</dt><dd>من {s.min} إلى {s.max}</dd></div>}{s.max_items && <div><dt>العدد</dt><dd>لين {s.max_items}</dd></div>}</dl>
    {kids && <details><summary><ChevronDown size={16} aria-hidden="true" />{s.type === 'list' ? `حقول كل عنصر (${kids.length})` : `الحقول (${kids.length})`}</summary><SettingList list={kids} inner /></details>}
  </li>;
}
export default function SettingList({ list, inner }) { return <ul className="sets">{list.map((s) => <Row key={s.id} s={s} inner={inner} />)}</ul>; }
