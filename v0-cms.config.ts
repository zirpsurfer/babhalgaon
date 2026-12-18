import { defineCollection, defineConfig, fields } from 'v0-cms/config'
import { z } from 'zod'

export default defineConfig({
  collections: {
    projects: defineCollection({ label: 'Illustrative development projects', body: false, schema: z.object({ title: z.string(), titleMr: z.string(), description: z.string(), descriptionMr: z.string(), status: z.string(), image: z.string(), category: z.string() }) }),
    notices: defineCollection({ label: 'Illustrative notices', body: false, schema: z.object({ title: z.string(), titleMr: z.string(), date: z.string(), category: z.string(), categoryMr: z.string() }) }),
    members: defineCollection({ label: 'Gram Panchayat members', body: false, titleField: 'name', schema: z.object({ name: z.string(), nameMr: z.string(), role: z.string(), roleMr: z.string(), image: fields.image(), illustrative: z.boolean().default(true), order: z.number().default(0) }) }),
    achievements: defineCollection({ label: 'Village achievements', body: false, schema: z.object({ name: z.string(), nameMr: z.string(), category: z.string(), categoryMr: z.string(), achievement: z.string(), achievementMr: z.string(), image: fields.image().optional(), illustrative: z.boolean().default(false) }) }),
    gallery: defineCollection({ label: 'Babhalgaon photo gallery', body: false, schema: z.object({ title: z.string(), titleMr: z.string(), alt: z.string(), altMr: z.string(), category: z.string(), categoryMr: z.string(), image: fields.url(), order: z.number().default(0) }) }),
  },
})
