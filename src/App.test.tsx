import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import { QueryClientProvider } from '@tanstack/react-query'
import { createQueryClient } from './lib/query-client'
import { ToastProvider } from './components/toast'
import { AuthProvider } from './features/auth/auth'
import { routes } from './router'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  return render(
    <QueryClientProvider client={createQueryClient()}>
      <ToastProvider><AuthProvider><RouterProvider router={router} /></AuthProvider></ToastProvider>
    </QueryClientProvider>,
  )
}

describe('App routing', () => {
  it('renders the home page at /', async () => {
    renderAt('/')

    expect(
      await screen.findByRole('heading', { name: 'Get started' }, { timeout: 5000 }),
    ).toBeInTheDocument()
  })

  it('navigates to the about page', async () => {
    const user = userEvent.setup()
    renderAt('/')

    await user.click(await screen.findByRole('link', { name: 'About' }, { timeout: 5000 }))

    expect(
      await screen.findByRole('heading', { name: 'About' }, { timeout: 5000 }),
    ).toBeInTheDocument()
  })

  it('renders the not-found page for unknown paths', async () => {
    renderAt('/no-such-page')

    expect(
      await screen.findByRole('heading', { name: 'Page not found' }, { timeout: 5000 }),
    ).toBeInTheDocument()
  })

  it('lists items and opens a detail page', async () => {
    const user = userEvent.setup()
    renderAt('/items')
    await user.click(await screen.findByRole('link', { name: 'First item' }, { timeout: 5000 }))
    expect(
      await screen.findByRole('heading', { name: 'First item' }, { timeout: 5000 }),
    ).toBeInTheDocument()
  })

  it('filters the item list by URL query parameters', async () => {
    renderAt('/items?q=First')
    expect(await screen.findByRole('link', { name: 'First item' }, { timeout: 5000 })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Second item' })).not.toBeInTheDocument()
  })

  it('redirects unauthenticated users from /items/new to login and back', async () => {
    const user = userEvent.setup()
    renderAt('/items/new')
    expect(await screen.findByText('Mock sign-in for the template. Replace with the real provider.', {}, { timeout: 5000 })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(await screen.findByRole('heading', { name: 'New item' }, { timeout: 5000 })).toBeInTheDocument()
  })

  it('increments the counter on the home page', async () => {
    const user = userEvent.setup()
    renderAt('/')

    await user.click(
      await screen.findByRole('button', { name: 'Count is 0' }, { timeout: 5000 }),
    )

    expect(
      screen.getByRole('button', { name: 'Count is 1' }),
    ).toBeInTheDocument()
  })
})
