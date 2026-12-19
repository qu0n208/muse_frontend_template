import { useNavigate } from 'react-router'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ItemForm } from '@/features/items/item-form'

function ItemNewPage() {
  const navigate = useNavigate()
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-semibold tracking-tight">New item</h1>
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Create item</CardTitle>
        </CardHeader>
        <CardContent>
          <ItemForm onCreated={() => void navigate('/items')} />
        </CardContent>
      </Card>
    </div>
  )
}

export default ItemNewPage
