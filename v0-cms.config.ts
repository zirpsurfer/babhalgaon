import { defineCollection, defineConfig } from 'v0-cms/config'
import { z } from 'zod'

export default defineConfig({
  collections: {
    projects: defineCollection({ label: 'Illustrative development projects', body: false, schema: z.object({ title: z.string(), titleMr: z.string(), description: z.string(), descriptionMr: z.string(), status: z.string(), image: z.string(), category: z.string() }) }),
    notices: defineCollection({ label: 'Illustrative notices', body: false, schema: z.object({ title: z.string(), titleMr: z.string(), date: z.string(), category: z.string(), categoryMr: z.string() }) }),
  },
})
