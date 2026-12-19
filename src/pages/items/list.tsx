import { Link } from 'react-router'

import { QueryState } from '@/components/query-state'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useItems } from '@/features/items/api'

function ItemListPage() {
  const query = useItems()
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold tracking-tight">Items</h1>
        <Button asChild>
          <Link to="/items/new">New item</Link>
        </Button>
      </div>
      <QueryState
        query={query}
        isEmpty={(items) => items.length === 0}
        emptyMessage="No items yet. Create the first one."
      >
        {(items) => (
          <ul className="flex flex-col gap-3">
            {items.map((item) => (
              <li key={item.id}>
                <Card>
                  <CardHeader>
                    <CardTitle>
                      <Link to={`/items/${item.id}`} className="hover:underline">
                        {item.title}
                      </Link>
                    </CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </QueryState>
    </div>
  )
}

export default ItemListPage
