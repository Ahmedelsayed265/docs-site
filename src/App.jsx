import { useEffect, useState } from 'react'; import { Routes, Route, useLocation, Link, NavLink } from 'react-router-dom'; import { Search, Moon, Sun, Menu, X } from 'lucide-react';
import Home from './pages/Home.jsx'; import Guide from './pages/Guide.jsx'; import { Sections, SectionPage } from './pages/Sections.jsx'; import { Settings, SettingsPage } from './pages/Settings.jsx'; import Planner from './pages/Planner.jsx';
import SearchBox from './components/SearchBox.jsx'; import { Mark } from './components/bits.jsx'; import { GUIDES } from './guides.js'; import { titles } from './titles.js';
const NAV = [['/guides/quick-start', 'الأدلة', '/guides'], ['/sections', 'الأقسام', '/sections'], ['/settings', 'الإعدادات', '/settings'], ['/planner', 'رتّب صفحتك', '/planner']];
const Missing = () => <main className="wrap missing" id="main"><Mark /><h1>ما لقينا هالصفحة</h1><p>يمكن الرابط قديم. جرّب البحث أو ارجع للبداية.</p><Link className="btn" to="/">الصفحة الأولى</Link></main>;
export default function App() {
  const { pathname, hash } = useLocation(), [find, setFind] = useState(false), [menu, setMenu] = useState(false), [dark, setDark] = useState(null);
  useEffect(() => { document.title = titles(pathname).title; setMenu(false); if (hash) { const t = setTimeout(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView(), 60); return () => clearTimeout(t); } window.scrollTo(0, 0); }, [pathname, hash]);
  useEffect(() => { const d = document.documentElement; setDark(d.dataset.theme ? d.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);
    const k = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' || e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); setFind(true); } if (e.key === 'Escape') setMenu(false); }; addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, []);
  const flip = () => { const t = dark ? 'light' : 'dark'; document.documentElement.dataset.theme = t; try { localStorage.setItem('rd-theme', t); } catch { /* private window */ } setDark(!dark); };
  return <>
    <a className="skip" href="#main">تخطَّ إلى المحتوى</a>
    <header className="top"><div className="wrap">
      <Link className="brand" to="/" aria-label="دليل ثيم رِواق، الصفحة الأولى"><Mark /><b>رِواق</b><span>دليل التاجر</span></Link>
      <nav aria-label="القائمة الرئيسية">{NAV.map(([to, n, on]) => <NavLink key={to} to={to} className={pathname.startsWith(on) ? 'on' : ''}>{n}</NavLink>)}</nav>
      <button className="find" type="button" aria-label="ابحث في الدليل" onClick={() => setFind(true)}><Search size={18} aria-hidden="true" /><span>ابحث في الدليل</span><kbd>Ctrl K</kbd></button>
      <button className="ico" type="button" onClick={flip} aria-label={dark ? 'الوضع الفاتح' : 'الوضع الداكن'}>{dark ? <Sun size={20} /> : <Moon size={20} />}</button>
      <button className="ico burger" type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="menu" aria-label="القائمة">{menu ? <X size={22} /> : <Menu size={22} />}</button>
    </div></header>
    {menu && <div className="sheet" id="menu"><nav aria-label="قائمة الجوال">{NAV.slice(1).map(([to, n]) => <Link key={to} className="big" to={to}>{n}</Link>)}{GUIDES.map((g) => <section key={g.name}><h2>{g.name}</h2>{g.items.map((i) => <Link key={i.id} to={'/guides/' + i.id}>{i.name}</Link>)}</section>)}</nav></div>}
    <Routes><Route path="/" element={<Home find={() => setFind(true)} />} /><Route path="/guides/:id" element={<Guide />} /><Route path="/sections" element={<Sections />} /><Route path="/sections/:id" element={<SectionPage />} /><Route path="/settings" element={<Settings />} /><Route path="/settings/:id" element={<SettingsPage />} /><Route path="/planner" element={<Planner />} /><Route path="*" element={<Missing />} /></Routes>
    <footer className="foot"><div className="wrap"><div className="brand"><Mark /><b>رِواق</b></div><p>دليل ثيم رِواق لمتاجر زد. الصور من متجر تجريبي، والمنتجات والأسعار والأرقام فيها أمثلة.</p><nav aria-label="روابط التذييل"><Link to="/guides/troubleshooting">حل المشاكل</Link><Link to="/guides/limits">حدود الثيم</Link><Link to="/guides/changelog">سجل التحديثات</Link></nav></div></footer>
    {find && <SearchBox close={() => setFind(false)} />}
  </>;
}
