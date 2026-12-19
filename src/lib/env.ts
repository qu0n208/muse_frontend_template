import { z } from 'zod'

/** Validated environment variables. VITE_ variables are embedded in the
 * client bundle and public: never put secrets here. */
const envSchema = z.object({
  VITE_API_BASE_URL: z.string().min(1).default('/api'),
})
export const env = envSchema.parse(import.meta.env)
