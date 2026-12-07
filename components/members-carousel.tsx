'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useCopy } from './village-site'

export type Member = { slug: string; name: string; nameMr: string; role: string; roleMr: string; image: string; illustrative: boolean; order: number }

export function MembersCarousel({ members }: { members: Member[] }) {
  const [index, setIndex] = useState(0)
  const t = useCopy()
  if (!members.length) return null
  const member = members[index % members.length]
  const move = (direction: number) => setIndex((current) => (current + direction + members.length) % members.length)

  return <section className="members-section" aria-label={t('ग्रामपंचायत सदस्य', 'Gram Panchayat members')} aria-roledescription="carousel">
    <div className="members-heading">
      <div><div className="eyebrow">PEOPLE OF THE PANCHAYAT</div><h2>{t('आपले ग्रामपंचायत सदस्य', 'Meet your Gram Panchayat')}</h2><p>{t('आपल्या गावासाठी काम करणारी माणसं.', 'The people working for our village.')}</p></div>
      {members.length > 1 && <div className="members-controls"><button type="button" aria-label={t('मागील सदस्य', 'Previous member')} onClick={() => move(-1)}><ArrowLeft size={20}/></button><span aria-hidden="true">{String(index + 1).padStart(2, '0')} / {String(members.length).padStart(2, '0')}</span><button type="button" aria-label={t('पुढील सदस्य', 'Next member')} onClick={() => move(1)}><ArrowRight size={20}/></button></div>}
    </div>
    <div className="member-slide" aria-live="polite" aria-atomic="true">
      <div className="member-photo"><img src={member.image} alt={member.illustrative ? t('प्रातिनिधिक चित्र, प्रत्यक्ष छायाचित्र नाही', 'Illustrative image, not an actual photograph') : t(member.nameMr, member.name)}/></div>
      <div className="member-copy"><span className="member-role">{t(member.roleMr, member.role)}</span><h3>{t(member.nameMr, member.name)}</h3><p>{member.illustrative ? t('प्रातिनिधिक चित्र — प्रत्यक्ष छायाचित्र नाही.', 'Illustrative image — not an actual photograph.') : t('ग्रामपंचायत बाभळगाव', 'Gram Panchayat Babhalgaon')}</p></div>
    </div>
    <p className="member-note">{t('इतर सदस्यांची माहिती आणि खरी छायाचित्रे उपलब्ध झाल्यावर जोडता येतील.', 'Other members’ details and actual photographs can be added when available.')}</p>
  </section>
}
