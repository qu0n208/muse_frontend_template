import { Suspense } from 'react'
import { createBrowserRouter, type RouteObject } from 'react-router'

import { Layout } from '@/components/layout'
import { RequireAuth } from '@/features/auth/auth'
import {
  AboutPage,
  HomePage,
  ItemDetailPage,
  ItemListPage,
  ItemNewPage,
  LoginPage,
  NotFoundPage,
} from '@/pages/lazy-pages'

function withSuspense(element: React.ReactNode) {
  return <Suspense fallback={<p role="status" className="text-muted-foreground">Loading…</p>}>{element}</Suspense>
}

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { index: true, element: withSuspense(<HomePage />) },
      { path: 'about', element: withSuspense(<AboutPage />) },
      { path: 'items', element: withSuspense(<ItemListPage />) },
      { path: 'login', element: withSuspense(<LoginPage />) },
      {
        element: <RequireAuth />,
        children: [{ path: 'items/new', element: withSuspense(<ItemNewPage />) }],
      },
      { path: 'items/:id', element: withSuspense(<ItemDetailPage />) },
      { path: '*', element: withSuspense(<NotFoundPage />) },
    ],
  },
]

export const router = createBrowserRouter(routes)
