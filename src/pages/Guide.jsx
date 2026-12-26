import { useEffect, useRef, useState } from 'react'; import { Link, NavLink, useParams, useLocation } from 'react-router-dom'; import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GUIDES, FLAT, load, useGuide } from '../guides.js'; import { Crumbs } from '../components/bits.jsx'; import guides from '../data/guides.json'; import { slug } from '../search.js';
export default function Guide() {
  const { id } = useParams(), { hash } = useLocation(), Body = useGuide(id), i = FLAT.findIndex((g) => g.id === id), g = FLAT[i], art = useRef(), [now, setNow] = useState('');
  useEffect(() => { load(id); }, [id]);
  useEffect(() => { if (!Body) return; if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView(); const hs = [...art.current.querySelectorAll('h2')]; const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setNow(e.target.id)), { rootMargin: '-80px 0px -65% 0px' }); hs.forEach((h) => io.observe(h)); return () => io.disconnect(); }, [Body, hash]);
  if (!g) return <main className="wrap missing" id="main"><h1>هالدليل غير موجود</h1><Link className="btn" to="/guides/quick-start">ابدأ من البداية السريعة</Link></main>;
  const prev = FLAT[i - 1], next = FLAT[i + 1], heads = guides[id]?.heads || [];
  return <div className="wrap doc"><div className="side"><nav aria-label="كل الأدلة">{GUIDES.map((x) => <section key={x.name}><h2>{x.name}</h2>{x.items.map((k) => <NavLink key={k.id} to={'/guides/' + k.id}>{k.name}</NavLink>)}</section>)}</nav></div>
    <main id="main" className="read"><Crumbs items={[['الأدلة', '/guides/quick-start'], [g.group], [g.name]]} /><h1>{g.name}</h1><p className="lead">{g.text}</p><article ref={art}>{Body ? <Body /> : <p className="none">لحظة</p>}</article>
      <nav className="turn" aria-label="السابق والتالي">{prev ? <Link to={'/guides/' + prev.id}><ArrowRight size={18} aria-hidden="true" /><span>السابق<b>{prev.name}</b></span></Link> : <span />}{next && <Link className="next" to={'/guides/' + next.id}><span>التالي<b>{next.name}</b></span><ArrowLeft size={18} aria-hidden="true" /></Link>}</nav></main>
    <div className="toc">{heads.length > 1 && <nav aria-label="في هذه الصفحة"><h2>في هذه الصفحة</h2>{heads.map((h) => <a key={h} href={'#' + slug(h)} className={now === slug(h) ? 'on' : ''}>{h}</a>)}</nav>}</div></div>;
}
