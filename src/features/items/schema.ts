import { z } from 'zod'

export const itemSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  createdAt: z.string(),
})

export type Item = z.infer<typeof itemSchema>

export const itemListSchema = z.array(itemSchema)
