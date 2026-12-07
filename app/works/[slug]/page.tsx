import { notFound } from 'next/navigation'
import { VillageSite } from '@/components/village-site'
import { getVillageContent } from '@/lib/cms'

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const content = await getVillageContent()
  if (!content.projects.some(project => project.slug === slug)) notFound()
  return <VillageSite section="project" projectSlug={slug} {...content}/>
}
