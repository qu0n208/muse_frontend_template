import { http, HttpResponse } from 'msw'

import type { Item } from '@/features/items/schema'

export const mockItems: Item[] = [
  {
    id: '1',
    title: 'First item',
    description: 'A sample item served by MSW.',
    createdAt: '2026-12-20T00:00:00.000Z',
  },
  {
    id: '2',
    title: 'Second item',
    description: 'Another sample item.',
    createdAt: '2026-12-20T00:00:00.000Z',
  },
]

export const handlers = [
  http.get('*/api/items', () => HttpResponse.json(mockItems)),
  http.post('*/api/items', async ({ request }) => {
    const input = (await request.json()) as { title: string; description: string }
    return HttpResponse.json(
      { id: '3', ...input, createdAt: '2026-12-20T00:00:00.000Z' },
      { status: 201 },
    )
  }),
  http.get('*/api/items/:id', ({ params }) => {
    const item = mockItems.find((candidate) => candidate.id === params.id)
    if (!item) {
      return HttpResponse.json({ message: 'Not found' }, { status: 404 })
    }
    return HttpResponse.json(item)
  }),
]
