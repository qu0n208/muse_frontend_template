import type { z } from 'zod'

export class ApiError extends Error {
  readonly status: number
  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

import { env } from './env'

const API_BASE_URL = env.VITE_API_BASE_URL

/**
 * fetch wrapper that validates the response body with a Zod schema.
 * Throws ApiError for non-2xx responses and ZodError for shape mismatches,
 * so callers (TanStack Query) surface both through the same error state.
 */
export async function apiFetch<T>(
  path: string,
  schema: z.ZodType<T>,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  })
  if (!response.ok) {
    throw new ApiError(response.status, `Request failed: ${response.status}`)
  }
  const data: unknown = await response.json()
  return schema.parse(data)
}
