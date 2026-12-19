import { useState } from 'react'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { BarChart } from '@/components/bar-chart'
import { Label } from '@/components/ui/label'

function HomePage() {
  const [count, setCount] = useState(0)

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="text-4xl font-semibold tracking-tight">Get started</h1>
        <p className="text-muted-foreground">
          Edit <code className="font-mono text-sm">src/pages/home.tsx</code>{' '}
          and save to test <code className="font-mono text-sm">HMR</code>
        </p>
      </div>

      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Design foundation</CardTitle>
          <CardDescription>
            Tailwind CSS v4 + shadcn/ui-style components owned in this
            repository.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="Your name" />
        </CardContent>
        <CardFooter>
          <Button
            type="button"
            onClick={() => setCount((current) => current + 1)}
          >
            Count is {count}
          </Button>
        </CardFooter>
      </Card>

      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Chart pattern</CardTitle>
          <CardDescription>Dependency-free SVG chart with a data table for screen readers.</CardDescription>
        </CardHeader>
        <CardContent>
          <BarChart title="Items by category" data={[
            { label: 'Category A', value: 12 },
            { label: 'Category B', value: 7 },
            { label: 'Category C', value: 4 },
          ]} />
        </CardContent>
      </Card>
    </div>
  )
}

export default HomePage
