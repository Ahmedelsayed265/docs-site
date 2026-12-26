import { useEffect, useId, useState } from 'react'; import { Link } from 'react-router-dom'; import { Info, TriangleAlert, Lightbulb, ChevronLeft, Monitor, Smartphone } from 'lucide-react'; import data from '../data/index.json';
export const url = (p) => import.meta.env.BASE_URL + p;
export const Mark = () => <svg className="mark" viewBox="18 6 64 88" aria-hidden="true"><path fill="currentColor" fillRule="evenodd" d="M20 92V38a30 30 0 0 1 60 0v54ZM28 92V38a22 22 0 0 1 44 0v54Z" /><path fill="var(--copper)" d="M39 92V61a11 11 0 0 1 22 0v31Z" /></svg>;
export const Pic = ({ shot, alt = '', eager, ...p }) => shot ? <img src={url(shot.src)} width={shot.w} height={shot.h} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" {...p} /> : <span className="nopic"><Mark /></span>;
const KIND = { info: [Info, 'معلومة'], tip: [Lightbulb, 'نصيحة'], warn: [TriangleAlert, 'انتبه'] };
export const Note = ({ kind = 'info', title, children }) => { const [I, n] = KIND[kind]; return <aside className={'note ' + kind}><I size={20} aria-hidden="true" /><div><b>{title || n}</b>{children}</div></aside>; };
export const Crumbs = ({ items }) => <nav className="crumbs" aria-label="مسار الصفحة">{items.map(([n, to], i) => <span key={i}>{to ? <Link to={to}>{n}</Link> : <span aria-current="page">{n}</span>}{i < items.length - 1 && <ChevronLeft size={14} aria-hidden="true" />}</span>)}</nav>;
export const Thumb = ({ s }) => <span className={'thumb' + (s.shot && s.shot.w / s.shot.h > 1.65 ? ' wide' : '')}><Pic shot={s.shot} /></span>;
export const SectionCard = ({ s, n }) => <Link className="scard" to={'/sections/' + s.id}><Thumb s={s} /><b>{n && <i>{n}</i>}{s.name}</b><span>{s.what}</span></Link>;
export const byId = Object.fromEntries(data.sections.map((s) => [s.id, s]));
export function DeviceShot({ s }) {
  const [phone, set] = useState(false), id = useId(); useEffect(() => { if (s.shotM && matchMedia('(max-width: 700px)').matches) set(true); }, [s]); if (!s.shot && !s.shotM) return null; const on = !s.shot || (phone && !!s.shotM);
  return <figure className={'device' + (on ? ' phone' : '')}>
    {s.shot && s.shotM && <div className="switch" role="group" aria-label="مقاس الصورة"><button type="button" id={id + 'd'} aria-pressed={!on} onClick={() => set(false)}><Monitor size={17} aria-hidden="true" />كمبيوتر</button><button type="button" id={id + 'm'} aria-pressed={on} onClick={() => set(true)}><Smartphone size={17} aria-hidden="true" />جوال</button></div>}
    <div className="frame" tabIndex={0} role="group" aria-label="صورة القسم"><Pic shot={on ? s.shotM : s.shot} alt={`قسم ${s.name} على ${on ? 'الجوال' : 'الكمبيوتر'}`} eager /></div></figure>;
}
