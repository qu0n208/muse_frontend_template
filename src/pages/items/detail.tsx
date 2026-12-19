import { Link, useParams } from 'react-router'

import { QueryState } from '@/components/query-state'
import { useItem } from '@/features/items/api'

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
              Created: {new Date(item.createdAt).toLocaleString()}
            </p>
          </article>
        )}
      </QueryState>
    </div>
  )
}

export default ItemDetailPage
