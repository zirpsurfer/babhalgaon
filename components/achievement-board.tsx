'use client'

import Link from 'next/link'
import { ArrowRight, Award } from 'lucide-react'
import { useCopy } from './village-site'

export type Achievement = { slug: string; name: string; nameMr: string; category: string; categoryMr: string; achievement: string; achievementMr: string; image?: string; illustrative: boolean }

export function AchievementBoard({ achievements }: { achievements: Achievement[] }) {
  const t = useCopy()
  return <section className="section achievement-section" id="achievements" aria-labelledby="achievement-heading">
    <div className="wrap">
      <div className="section-head"><div><div className="eyebrow">OUR PEOPLE, OUR PRIDE</div><h2 id="achievement-heading">{t('गावाचा गौरव फलक', 'Our village, our pride')}</h2><p>{t('आपल्या ग्रामस्थांच्या कर्तृत्वाला आणि मेहनतीला मानाचा सलाम.', 'Celebrating the dedication and achievements of our villagers.')}</p></div><Link href="/contact" className="text-link">{t('संपर्क माहिती', 'Contact information')} <ArrowRight size={16}/></Link></div>
      {achievements.some(item => item.illustrative) && <div className="prototype-note">{t('खालील नमुना नोंदींमधील नावे व यश काल्पनिक आहेत आणि छायाचित्रे AI द्वारे तयार केलेली आहेत. त्याऐवजी ग्रामस्थांची पडताळलेली माहिती जोडता येईल.', 'The names and achievements in sample entries are fictional, and their portraits are AI-generated. Replace them with verified village stories.')}</div>}
      {achievements.length ? <div className="achievement-grid">{achievements.map(item => <article className="achievement-card" key={item.slug}><div className="achievement-card-top">{item.image ? <img className="achievement-photo" src={item.image} alt={item.illustrative ? t('काल्पनिक व्यक्तीचे AI-निर्मित नमुना चित्र', 'AI-generated portrait of a fictional person') : t(item.nameMr, item.name)} /> : <span className="achievement-icon"><Award size={23} aria-hidden="true"/></span>}<span className="achievement-category">{t(item.categoryMr, item.category)}</span></div><h3>{t(item.nameMr, item.name)}</h3><p>{t(item.achievementMr, item.achievement)}</p>{item.illustrative && <span className="achievement-example">{t('नमुना नोंद', 'Example entry')}</span>}</article>)}</div> : <p>{t('ग्रामस्थांच्या कर्तृत्वाच्या नोंदी लवकरच येथे दिसतील.', 'Village achievements will appear here soon.')}</p>}
    </div>
  </section>
}
