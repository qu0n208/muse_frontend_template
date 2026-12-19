import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { apiFetch } from '@/lib/api'

import { itemListSchema, itemSchema, type ItemInput } from './schema'

export const itemKeys = {
  all: ['items'] as const,
  list: () => [...itemKeys.all, 'list'] as const,
  detail: (id: string) => [...itemKeys.all, 'detail', id] as const,
}

export function useItems() {
  return useQuery({
    queryKey: itemKeys.list(),
    queryFn: () => apiFetch('/items', itemListSchema),
  })
}

export function useItem(id: string) {
  return useQuery({
    queryKey: itemKeys.detail(id),
    queryFn: () => apiFetch(`/items/${id}`, itemSchema),
  })
}

export function useCreateItem() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: ItemInput) =>
      apiFetch('/items', itemSchema, {
        method: 'POST',
        body: JSON.stringify(input),
      }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: itemKeys.all })
    },
  })
}
