import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'

import { ErrorBoundary } from '@/components/error-boundary'
import { useAuth } from '@/features/auth/auth-context'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/items', label: 'Items' },
]

function Layout() {
  const { user, signOut } = useAuth()
  const location = useLocation()
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch { /* storage unavailable */ }
  }, [dark])

  const toggleDark = () => setDark((current) => !current)

  return (
    <div className="flex min-h-svh flex-col">
      <header className="border-b">
        <div className="mx-auto flex h-14 w-full max-w-5xl items-center gap-6 px-6">
          <span className="font-semibold">frontend-app-template</span>
          <nav className="flex items-center gap-4" aria-label="Main">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'text-sm text-muted-foreground transition-colors hover:text-foreground',
                    isActive && 'font-medium text-foreground',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            {user ? (
              <>
                <span className="text-sm text-muted-foreground">{user.name}</span>
                <Button type="button" variant="ghost" size="sm" onClick={signOut}>Sign out</Button>
              </>
            ) : (
              <Button asChild variant="ghost" size="sm"><Link to="/login">Sign in</Link></Button>
            )}
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={toggleDark}
            aria-label="Toggle dark mode"
            aria-pressed={dark}
          >
            {dark ? <Sun /> : <Moon />}
          </Button>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
        <ErrorBoundary resetKey={location.pathname}><Outlet /></ErrorBoundary>
      </main>
      <footer className="border-t py-6">
        <p className="mx-auto w-full max-w-5xl px-6 text-sm text-muted-foreground">
          Built with React + TypeScript + Vite.
        </p>
      </footer>
    </div>
  )
}

export { Layout }
