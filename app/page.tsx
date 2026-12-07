import { VillageSite } from '@/components/village-site'
import { getVillageContent } from '@/lib/cms'

export default async function Page() {
  const content = await getVillageContent()
  return <VillageSite section="home" {...content} />
}
