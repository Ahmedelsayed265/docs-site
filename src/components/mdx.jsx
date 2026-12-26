import { useEffect, useState } from 'react'; import { Link } from 'react-router-dom'; import { ChevronLeft, Check } from 'lucide-react';
import data from '../data/index.json'; import design from '../data/design.json'; import groups from '../data/groups.json'; import SettingList from './SettingList.jsx'; import { Note, Pic, SectionCard, byId } from './bits.jsx'; import { slug } from '../search.js';
const plain = (c) => (Array.isArray(c) ? c.map(plain).join('') : c?.props ? plain(c.props.children) : c ?? '');
const H = (T) => function Heading({ children }) { return <T id={slug(plain(children))}>{children}</T>; };
const AREA = { layout: 'إعدادات رِواق العامة', header: 'رأس الصفحة', footer: 'تذييل الصفحة' }, G = Object.fromEntries(groups.map((g) => [g.id, g]));
/* where to find something in the theme editor; the names come from the theme itself */
const Where = ({ g, s }) => { const x = G[g], one = s && x.settings.find((k) => k.id === s); if (!x || (s && !one)) throw new Error(`Where: ${g} ${s}`); return <p className="where"><span>التخصيص</span><ChevronLeft size={15} aria-hidden="true" />{AREA[x.area] !== x.name && <><span>{AREA[x.area]}</span><ChevronLeft size={15} aria-hidden="true" /></>}<Link to={`/settings/${g}${s ? '#s-' + s : ''}`}>{x.name}{one ? ': ' + one.label : ''}</Link></p>; };
const Options = ({ g, ids }) => { const list = ids.split(' ').map((i) => { const s = G[g].settings.find((k) => k.id === i); if (!s) throw new Error(`Options: ${g} ${i}`); return s; }); return <><SettingList list={list} inner /><p className="all"><Link to={'/settings/' + g}>كل إعدادات «{G[g].name}» ({G[g].settings.length})</Link></p></>; };
const Steps = ({ children }) => <div className="steps">{children}</div>;
const Sections = ({ ids }) => <div className="sgrid mini">{ids.split(' ').map((i) => { if (!byId[i]) throw new Error('Sections: ' + i); return <SectionCard key={i} s={byId[i]} />; })}</div>;
const Shot = ({ name, alt, phone }) => { const s = design.pages[name]; if (!s) throw new Error('Shot: ' + name); return <figure className={'shot' + (phone ? ' tall' : '')}><Pic shot={s} alt={alt} /><figcaption>{alt}</figcaption></figure>; };
const Designs = ({ of }) => { const [at, set] = useState(0), list = design[of], x = list[at]; return <div className="designs"><div className="picks" role="group" aria-label="التصاميم">{list.map((d, i) => <button key={d.v} type="button" aria-pressed={i === at} onClick={() => set(i)}><i>{i + 1}</i>{d.name.replace(/^.*?—\s*/, '')}</button>)}</div><figure><Pic shot={x.shot} alt={x.name} /><figcaption>{x.name}</figcaption></figure></div>; };
const Palettes = () => {
  const [at, set] = useState(0), [dark, setDark] = useState(false), p = design.palettes[at], c = (dark && p.dark) || p.light;
  const NAMES = [['bg', 'الخلفية'], ['surface', 'البطاقات'], ['text', 'النص'], ['muted', 'النص الثانوي'], ['primary', 'الأزرار'], ['accent', 'اللون المميز'], ['sale', 'الخصم'], ['line', 'الخطوط']];
  return <div className="pal"><div className="picks" role="group" aria-label="لوحات الألوان">{design.palettes.map((d, i) => <button key={d.v} type="button" aria-pressed={i === at} onClick={() => set(i)}><span className="dots" aria-hidden="true">{['primary', 'accent', 'surface'].map((k) => <i key={k} style={{ background: d.light[k] }} />)}</span>{d.name}</button>)}</div>
    <div className="pal-view" style={{ background: c.bg, color: c.text, borderColor: c.line }}><div className="pal-top"><b>{p.name}</b><button type="button" style={{ borderColor: c.text, color: c.text }} aria-pressed={dark} onClick={() => setDark(!dark)}>{dark ? 'اعرض الفاتح' : 'اعرض الداكن'}</button></div>
      <div className="pal-card" style={{ background: c.surface }}><p>عطر عود وعنبر</p><small style={{ color: c.muted }}>100 مل</small><strong style={{ color: c.sale }}>149 ريال</strong><span className="fake" style={{ background: c.primary, color: c['on-primary'] }}>أضف للسلة</span><em style={{ color: c.accent }}>تفاصيل أكثر</em></div>
      <ul>{NAMES.map(([k, n]) => <li key={k}><i style={{ background: c[k], borderColor: c.line }} /><span>{n}</span><code dir="ltr" style={{ color: c.muted }}>{c[k]}</code></li>)}</ul></div></div>;
};
const Checklist = ({ id, items }) => {
  const key = 'rd-check-' + id, [done, set] = useState([]); useEffect(() => { try { set(JSON.parse(localStorage.getItem(key)) || []); } catch { /* nothing saved */ } }, [key]);
  const all = items.flatMap((g) => g[1]), n = all.filter((x) => done.includes(x)).length, flip = (x) => { const d = done.includes(x) ? done.filter((y) => y !== x) : [...done, x]; set(d); try { localStorage.setItem(key, JSON.stringify(d)); } catch { /* private window */ } };
  return <div className="check"><div className="check-top" aria-live="polite"><b>{n === all.length ? 'متجرك جاهز للإطلاق' : `خلصت ${n} من ${all.length}`}</b><div className="bar"><i style={{ width: (n / all.length) * 100 + '%' }} /></div>{n > 0 && <button type="button" onClick={() => { set([]); try { localStorage.removeItem(key); } catch { /* private window */ } }}>ابدأ من جديد</button>}</div>
    {items.map(([name, list]) => <fieldset key={name}><legend>{name}</legend>{list.map((x) => <label key={x}><input type="checkbox" checked={done.includes(x)} onChange={() => flip(x)} /><span className="tick"><Check size={15} aria-hidden="true" /></span><span>{x}</span></label>)}</fieldset>)}</div>;
};
const A = ({ href = '', children }) => (/^https?:/.test(href) ? <a href={href} target="_blank" rel="noreferrer">{children}</a> : <Link to={href}>{children}</Link>);
const Table = (p) => <div className="scroll" tabIndex={0} role="group" aria-label="جدول"><table {...p} /></div>;
const map = { h2: H('h2'), h3: H('h3'), a: A, table: Table, Note, Where, Options, Steps, Sections, Shot, Designs, Palettes, Checklist, N: ({ of }) => data.stats[of].toLocaleString('en') };
export const useMDXComponents = () => map;
