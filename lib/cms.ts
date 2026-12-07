import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'
export const cms = createCms({ config })

export async function getVillageContent() {
  const [projects, notices] = await Promise.all([cms.getEntries('projects'), cms.getEntries('notices')])
  return { projects: projects.map((entry) => ({ slug: entry.slug, ...entry.data })), notices: notices.map((entry) => ({ slug: entry.slug, ...entry.data })) }
}
