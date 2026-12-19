import type { UseQueryResult } from '@tanstack/react-query'
import type { ReactNode } from 'react'

import { Button } from '@/components/ui/button'

type QueryStateProps<T> = {
  query: UseQueryResult<T>
  /** Shown when data is present but empty (e.g. an empty list). */
  isEmpty?: (data: T) => boolean
  emptyMessage?: string
  children: (data: T) => ReactNode
}

/**
 * Shared loading / error / empty presentation for queries.
 * Keeps every data-driven screen consistent without repeating branches.
 */
export function QueryState<T>({
  query,
  isEmpty,
  emptyMessage = 'No data yet.',
  children,
}: QueryStateProps<T>) {
  if (query.isPending) {
    return (
      <p role="status" className="text-muted-foreground">
        Loading…
      </p>
    )
  }
  if (query.isError) {
    return (
      <div role="alert" className="flex flex-col items-start gap-2">
        {(() => {
          const status = (query.error as { status?: number } | null)?.status
          const message =
            status === 404 ? 'Not found.' :
            status === 401 ? 'Sign-in required.' :
            status === 403 ? 'You do not have access to this data.' :
            'Failed to load data.'
          return <p className="text-destructive">{message}</p>
        })()}
        <Button type="button" variant="outline" onClick={() => query.refetch()}>
          Retry
        </Button>
      </div>
    )
  }
  if (isEmpty?.(query.data)) {
    return <p className="text-muted-foreground">{emptyMessage}</p>
  }
  return <>{children(query.data)}</>
}
