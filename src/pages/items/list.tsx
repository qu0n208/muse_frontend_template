import { useEffect, useState } from 'react'
import { Link } from 'react-router'

import { QueryState } from '@/components/query-state'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useItems } from '@/features/items/api'
import { useListParams } from '@/hooks/use-list-params'

function ItemListPage() {
  const { params, update } = useListParams('createdAt-desc', ['createdAt-desc', 'createdAt-asc', 'title-asc', 'title-desc'])
  const [keyword, setKeyword] = useState(params.q)
  // Debounce search input so typing does not fire a request per keystroke.
  useEffect(() => {
    if (keyword === params.q) return
    const timer = setTimeout(() => update({ q: keyword, page: 1 }, { replace: true }), 300)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keyword])
  const query = useItems(params)
  const totalPages = query.data ? Math.max(1, Math.ceil(query.data.total / params.pageSize)) : 1
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold tracking-tight">Items</h1>
        <Button asChild><Link to="/items/new">New item</Link></Button>
      </div>
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="search">Search</Label>
          <Input id="search" value={keyword} placeholder="Keyword"
            onChange={(e) => setKeyword(e.target.value)} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="sort">Sort</Label>
          <select id="sort" value={params.sort} className="h-9 rounded-md border bg-transparent px-3 text-sm"
            onChange={(e) => update({ sort: e.target.value, page: 1 })}>
            <option value="createdAt-desc">Newest first</option>
            <option value="createdAt-asc">Oldest first</option>
            <option value="title-asc">Title A–Z</option>
            <option value="title-desc">Title Z–A</option>
          </select>
        </div>
      </div>
      <QueryState query={query} isEmpty={(d) => d.items.length === 0} emptyMessage="No items match.">
        {(data) => (
          <>
            <p className="text-sm text-muted-foreground">{data.total} items</p>
            <ul className="flex flex-col gap-3">
              {data.items.map((item) => (
                <li key={item.id}><Card><CardHeader>
                  <CardTitle><Link to={`/items/${item.id}`} className="hover:underline">{item.title}</Link></CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader></Card></li>
              ))}
            </ul>
            <div className="flex items-center gap-3">
              <Button type="button" variant="outline" disabled={params.page <= 1}
                onClick={() => update({ page: params.page - 1 })}>Previous</Button>
              <span className="text-sm">Page {params.page} / {totalPages}</span>
              <Button type="button" variant="outline" disabled={params.page >= totalPages}
                onClick={() => update({ page: params.page + 1 })}>Next</Button>
            </div>
          </>
        )}
      </QueryState>
    </div>
  )
}
export default ItemListPage
