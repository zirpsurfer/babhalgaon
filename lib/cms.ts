import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'
export const cms = createCms({ config })

export async function getVillageContent() {
  const [projects, notices, achievements, members, gallery] = await Promise.all([cms.getEntries('projects'), cms.getEntries('notices'), cms.getEntries('achievements'), cms.getEntries('members'), cms.getEntries('gallery')])
  return { projects: projects.map((entry) => ({ slug: entry.slug, ...entry.data })), notices: notices.map((entry) => ({ slug: entry.slug, ...entry.data })), achievements: achievements.map((entry) => ({ slug: entry.slug, ...entry.data })), members: members.map((entry) => ({ slug: entry.slug, ...entry.data })).sort((a, b) => a.order - b.order), gallery: gallery.map((entry) => ({ slug: entry.slug, ...entry.data })).sort((a, b) => a.order - b.order) }
}
