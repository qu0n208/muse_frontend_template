import { z } from 'zod'

export const itemSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  createdAt: z.string(),
})

export type Item = z.infer<typeof itemSchema>

export const itemListSchema = z.array(itemSchema)

export const itemInputSchema = z.object({
  title: z.string().min(1, 'Title is required.').max(100),
  description: z.string().max(500),
})

export type ItemInput = z.infer<typeof itemInputSchema>
