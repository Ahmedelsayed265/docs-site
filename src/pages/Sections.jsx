import { useState } from 'react'; import { Link, useParams, useSearchParams } from 'react-router-dom'; import { Search } from 'lucide-react';
import data from '../data/index.json'; import full from '../data/sections.json'; import { Crumbs, DeviceShot, Note, SectionCard, byId } from '../components/bits.jsx'; import SettingList from '../components/SettingList.jsx'; import { norm } from '../search.js';
export function Sections() {
  const [q, setQ] = useSearchParams(), goal = q.get('goal') || '', [w, setW] = useState(''), hit = norm(w), list = data.sections.filter((s) => (!goal || s.goal === goal) && (!hit || norm(`${s.name} ${s.en} ${s.what}`).includes(hit)));
  const pick = (g) => setQ(g ? { goal: g } : {}, { replace: true, preventScrollReset: true });
  return <main className="wrap page" id="main"><h1>أقسام الصفحة الرئيسية</h1><p className="lead">{data.stats.sections} قسم تركّب منها صفحتك. اختر الهدف، وادخل على أي قسم تشوف صورته وإعداداته.</p>
    <div className="filters"><label className="inp"><Search size={18} aria-hidden="true" /><input id="sq" value={w} onChange={(e) => setW(e.target.value)} placeholder="ابحث عن قسم" aria-label="ابحث عن قسم" /></label><div className="chips" role="group" aria-label="الهدف"><button type="button" aria-pressed={!goal} onClick={() => pick('')}>الكل</button>{Object.entries(data.goals).map(([k, g]) => <button key={k} type="button" aria-pressed={goal === k} onClick={() => pick(k)}>{g.name} <small>{data.sections.filter((s) => s.goal === k).length}</small></button>)}</div></div>
    {Object.entries(data.goals).map(([k, g]) => { const l = list.filter((s) => s.goal === k); return l.length > 0 && <section key={k} className="goal"><h2>{g.name}</h2><p>{g.text}</p><div className="sgrid">{l.map((s) => <SectionCard key={s.id} s={s} />)}</div></section>; })}
    {!list.length && <p className="none">ما فيه قسم بهالاسم. جرّب كلمة ثانية أو اختر «الكل».</p>}</main>;
}
export function SectionPage() {
  const { id } = useParams(), s = full.list.find((x) => x.id === id), [w, setW] = useState('');
  if (!s) return <main className="wrap missing" id="main"><h1>هالقسم غير موجود</h1><Link className="btn" to="/sections">كل الأقسام</Link></main>;
  const f = norm(w), ok = (x) => !f || norm(`${x.label} ${x.en} ${x.info || ''} ${(x.settings || []).map((k) => k.label).join(' ')}`).includes(f), own = s.settings.filter(ok), shared = full.common.filter((c) => s.shared.includes(c.id) && ok(c));
  return <main className="wrap page one" id="main"><Crumbs items={[['الأقسام', '/sections'], [data.goals[s.goal].name, '/sections?goal=' + s.goal], [s.name]]} />
    <div className="one-top"><div><h1>{s.name}</h1><p className="lead">{s.what}</p><p className="where"><span>التخصيص</span><span>الصفحة الرئيسية</span><span>إضافة قسم</span><b>{s.name}</b></p></div><section className="tips"><h2>قبل ما تستخدمه</h2><ul>{s.tips.map((t) => <li key={t}>{t}</li>)}</ul></section></div>
    <DeviceShot key={s.id} s={s} />
    {s.sample && <Note kind="warn" title="فيه محتوى مثال">القسم يجيك بصور ونصوص جاهزة، <b>وعملاؤك يشوفونها</b>. بدّلها بمحتواك أو أوقف خيار «عرض محتوى المثال» قبل الإطلاق.</Note>}
    <section className="setwrap"><div className="set-top"><h2>إعدادات القسم</h2><label className="inp"><Search size={18} aria-hidden="true" /><input id="fq" value={w} onChange={(e) => setW(e.target.value)} placeholder="صفّ الإعدادات" aria-label="صفّ الإعدادات" /></label></div>
      {own.length > 0 && <SettingList list={own} />}{shared.length > 0 && <><h3>إعدادات مشتركة في كل الأقسام</h3><p>الألوان والمسافات والظهور. اتركها فاضية عشان يتبع القسم شكل المتجر.</p><SettingList list={shared} /></>}{!own.length && !shared.length && <p className="none">ما فيه إعداد بهالاسم في هذا القسم.</p>}</section>
    <section className="goal"><h2>قريب منه</h2><div className="sgrid mini">{s.near.map((n) => <SectionCard key={n} s={byId[n]} />)}</div></section></main>;
}
