import { notFound } from 'next/navigation'
import { VillageSite } from '@/components/village-site'
import { getVillageContent } from '@/lib/cms'

const sections = ['about', 'administration', 'schemes', 'works', 'notices', 'contact', 'services', 'grievance', 'dashboard']
export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  if (!sections.includes(section)) notFound()
  return <VillageSite section={section} {...await getVillageContent()} />
}
