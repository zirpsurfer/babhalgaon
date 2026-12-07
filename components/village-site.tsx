'use client'

import Link from 'next/link'
import { createContext, useContext, useState } from 'react'
import { ArrowRight, ChevronDown, Globe2, Landmark, Leaf, Menu, X } from 'lucide-react'
import { HomeContent, InnerContent, type VillageContent } from './village-content'

type Language = 'mr' | 'en'
const LanguageContext = createContext<{ lang: Language; setLang: (lang: Language) => void }>({ lang: 'mr', setLang: () => {} })
export function LanguageProvider({ children }: { children: React.ReactNode }) { const [lang, setLang] = useState<Language>('mr'); return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider> }
export function useLanguage() { return useContext(LanguageContext) }
export function useCopy() { const { lang } = useLanguage(); return (mr: string, en: string) => lang === 'mr' ? mr : en }

const nav = [ ['/', 'मुख्यपृष्ठ', 'Home'], ['/about', 'गावाविषयी', 'About Village'], ['/administration', 'प्रशासन', 'Administration'], ['/schemes', 'शासकीय योजना', 'Government Schemes'], ['/works', 'विकासकामे', 'Development Works'], ['/notices', 'सूचना', 'Notices'], ['/contact', 'संपर्क', 'Contact'] ]

function Header({ section }: { section: string }) {
  const { lang, setLang } = useLanguage(); const t = useCopy(); const [open, setOpen] = useState(false)
  return <>
    <div className="utility"><div className="wrap utility-inner"><span>{t('महाराष्ट्र शासन | ग्रामविकास विभाग', 'Government of Maharashtra | Rural Development Department')}</span><span className="utility-right"><span>{t('प्रस्तावित संकेतस्थळ', 'PROPOSAL PROTOTYPE')}</span><span className="utility-sep"/><Globe2 size={15}/><button onClick={() => setLang(lang === 'mr' ? 'en' : 'mr')} aria-label="Switch language">{lang === 'mr' ? 'English' : 'मराठी'} <ChevronDown size={13}/></button></span></div></div>
    <header className="site-header"><div className="wrap header-inner"><Link href="/" className="brand" aria-label="Gram Panchayat Babhalgaon home"><span className="brand-emblem"><Landmark size={25}/><span>महाराष्ट्र</span></span><span><strong>ग्रामपंचायत बाबळगाव</strong><small>GRAM PANCHAYAT BABHALGAON</small></span></Link><nav className="desktop-nav" aria-label="Main navigation">{nav.map(([href,mr,en]) => <Link key={href} className={(section === 'home' ? href === '/' : href === `/${section}`) ? 'active' : ''} href={href}>{t(mr,en)}</Link>)}</nav><Link className="header-contact" href="/contact">{t('संपर्क करा', 'Get in touch')} <ArrowRight size={16}/></Link><button className="menu-button" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X/> : <Menu/>}</button></div>{open && <nav className="mobile-nav" aria-label="Mobile navigation">{nav.map(([href,mr,en]) => <Link onClick={() => setOpen(false)} key={href} href={href}>{t(mr,en)}</Link>)}</nav>}</header>
  </>
}
function Footer() { const t = useCopy(); return <footer><div className="wrap footer-grid"><div><div className="footer-brand"><span className="footer-mark"><Leaf size={24}/></span><div><strong>ग्रामपंचायत बाबळगाव</strong><small>GRAM PANCHAYAT BABHALGAON</small></div></div><p>{t('आपलं गाव, आपली माणसं, आपला विकास.', 'Our village, our people, our shared progress.')}</p><p>{t('जिल्हा धाराशिव, महाराष्ट्र', 'District Dharashiv, Maharashtra')}</p></div><div><h3>{t('महत्त्वाचे दुवे', 'Quick links')}</h3><Link href="/about">{t('गावाविषयी', 'About the village')}</Link><Link href="/schemes">{t('शासकीय योजना', 'Government schemes')}</Link><Link href="/works">{t('विकासकामे', 'Development works')}</Link></div><div><h3>{t('नागरिक सेवा', 'Citizen services')}</h3><Link href="/notices">{t('सूचना फलक', 'Noticeboard')}</Link><Link href="/grievance">{t('तक्रार नोंदणी', 'Register a grievance')}</Link><Link href="/contact">{t('संपर्क', 'Contact')}</Link></div><div><h3>{t('एक डिजिटल पाऊल', 'A digital step forward')}</h3><p>{t('ग्रामस्थांच्या सहभागातून अधिक सक्षम आणि पारदर्शक गावाकडे.', 'Towards a more transparent and connected village, together.')}</p><Link className="footer-link" href="/dashboard">{t('प्रशासकीय नमुना पहा', 'View dashboard concept')} <ArrowRight size={15}/></Link></div></div><div className="wrap footer-bottom"><span>© Gram Panchayat Babhalgaon · {t('प्रस्तावित नमुना', 'Proposal prototype')}</span><span>{t('माहिती केवळ प्रात्यक्षिकासाठी आहे.', 'Information is illustrative only.')}</span></div></footer> }
export function VillageSite({ section, projects, notices, projectSlug }: VillageContent & { section: string; projectSlug?: string }) { return <><Header section={section}/><main>{section === 'home' ? <HomeContent projects={projects} notices={notices}/> : <InnerContent section={section} projects={projects} notices={notices} projectSlug={projectSlug}/>}</main><Footer/></> }
