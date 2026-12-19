import { Moon, Sun } from 'lucide-react'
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
import { Label } from '@/components/ui/label'

function App() {
  const [count, setCount] = useState(0)
  const [dark, setDark] = useState(false)

  const toggleDark = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
  }

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-3xl flex-col items-center justify-center gap-8 px-6 py-16">
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="text-4xl font-semibold tracking-tight">Get started</h1>
        <p className="text-muted-foreground">
          Edit <code className="font-mono text-sm">src/App.tsx</code> and save
          to test <code className="font-mono text-sm">HMR</code>
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={toggleDark}
          aria-label="Toggle dark mode"
        >
          {dark ? <Sun /> : <Moon />}
          {dark ? 'Light' : 'Dark'}
        </Button>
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
    </main>
  )
}

export default App
