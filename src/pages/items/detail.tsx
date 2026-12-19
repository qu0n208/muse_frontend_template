import { Link, useParams } from 'react-router'

import { QueryState } from '@/components/query-state'
import { useItem } from '@/features/items/api'
import { formatDateTime } from '@/lib/format'

function ItemDetailPage() {
  const { id = '' } = useParams()
  const query = useItem(id)
  return (
    <div className="flex flex-col gap-6">
      <Link to="/items" className="text-sm text-muted-foreground hover:underline">
        ← Back to items
      </Link>
      <QueryState query={query}>
        {(item) => (
          <article className="flex flex-col gap-3">
            <h1 className="text-3xl font-semibold tracking-tight">{item.title}</h1>
            <p className="text-muted-foreground">{item.description}</p>
            <p className="text-sm text-muted-foreground">
              Created: {formatDateTime(item.createdAt)}
            </p>
          </article>
        )}
      </QueryState>
    </div>
  )
}

export default ItemDetailPage
