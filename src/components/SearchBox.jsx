import { useEffect, useRef, useState } from 'react'; import { useNavigate } from 'react-router-dom'; import { Search, X, CornerDownLeft } from 'lucide-react'; import { prepare, search } from '../search.js';
const START = ['شعار', 'صفحة المنتج', 'تابي', 'رمضان', 'مقاسات الصور', 'واتساب'];
export default function SearchBox({ close }) {
  const box = useRef(), input = useRef(), [q, setQ] = useState(''), [ok, setOk] = useState(false), [at, setAt] = useState(0), go = useNavigate();
  useEffect(() => { const was = document.activeElement; box.current.showModal(); input.current.focus(); prepare().then(() => setOk(true)); return () => was?.focus?.(); }, []);
  const list = ok ? search(q) : [], open = (d) => { close(); go(d.to); };
  const key = (e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setAt((n) => Math.min(n + 1, list.length - 1)); } if (e.key === 'ArrowUp') { e.preventDefault(); setAt((n) => Math.max(n - 1, 0)); } if (e.key === 'Enter' && list[at]) { e.preventDefault(); open(list[at]); } };
  useEffect(() => { box.current?.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' }); }, [at]);
  return <dialog ref={box} className="search" aria-label="البحث في الدليل" onClose={close} onClick={(e) => e.target === box.current && close()}><div>
    <div className="search-in"><Search size={20} aria-hidden="true" /><input ref={input} id="q" value={q} onChange={(e) => { setQ(e.target.value); setAt(0); }} onKeyDown={key} placeholder="اكتب اللي تبحث عنه" role="combobox" aria-expanded={list.length > 0} aria-controls="found" aria-activedescendant={list[at] ? 'f' + at : undefined} aria-label="كلمة البحث" autoComplete="off" /><button type="button" className="ico" onClick={close} aria-label="إغلاق"><X size={20} /></button></div>
    {q ? list.length ? <ul id="found" role="listbox" aria-label="النتائج">{list.map((d, i) => <li key={d.to + i} id={'f' + i} role="option" aria-selected={i === at} onMouseMove={() => i !== at && setAt(i)} onClick={() => open(d)}><span className="kind">{d.kind}</span><span><b>{d.title}</b><small>{d.sub}</small></span><CornerDownLeft size={16} aria-hidden="true" /></li>)}</ul> : <p className="none">{ok ? `ما لقينا شي عن «${q}». جرّب كلمة أقصر.` : 'لحظة، نجهّز البحث'}</p> : <div className="tries"><span>جرّب</span>{START.map((s) => <button key={s} type="button" onClick={() => { setQ(s); input.current.focus(); }}>{s}</button>)}</div>}
  </div></dialog>;
}
