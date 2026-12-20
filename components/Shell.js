'use client';
import Link from 'next/link';
import { useApp } from '@/lib/app';
export default function Shell({ children }) {
  const { t, lang, setLang, toggleTheme } = useApp();
  return (<>
    <header className="bar"><Link href="/home" className="brand">TT<b>upload</b></Link>
      <nav><Link href="/home">{t('home')}</Link><Link href="/my-files">{t('mine')}</Link></nav>
      <select aria-label="Language" value={lang} onChange={(e) => setLang(e.target.value)}><option value="en">EN</option><option value="fr">FR</option><option value="ar">عربي</option></select>
      <button className="ghost" onClick={toggleTheme} aria-label="Theme">◐</button></header>
    <main>{children}</main></>);
}
