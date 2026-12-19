import { lazy, Suspense } from 'react'
import { createBrowserRouter, type RouteObject } from 'react-router'

import { Layout } from '@/components/layout'
import { RequireAuth } from '@/features/auth/auth'

const HomePage = lazy(() => import('@/pages/home'))
const AboutPage = lazy(() => import('@/pages/about'))
const NotFoundPage = lazy(() => import('@/pages/not-found'))
const ItemListPage = lazy(() => import('@/pages/items/list'))
const ItemDetailPage = lazy(() => import('@/pages/items/detail'))
const ItemNewPage = lazy(() => import('@/pages/items/new'))
const LoginPage = lazy(() => import('@/pages/login'))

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
