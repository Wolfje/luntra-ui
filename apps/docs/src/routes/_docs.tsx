import { createFileRoute, Outlet } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { staticFunctionMiddleware } from '@tanstack/start-static-server-functions'
import { DocsLayout } from '@/components/DocsLayout'
import { getNavigation } from '@/lib/navigation'

const loadNavigation = createServerFn({ method: 'GET' })
  .middleware([staticFunctionMiddleware])
  .handler(() => getNavigation())

const DocsRoute = () => {
  const { navigation } = Route.useLoaderData()
  return (
    <DocsLayout navigation={navigation}>
      <Outlet />
    </DocsLayout>
  )
}

export const Route = createFileRoute('/_docs')({
  loader: async () => ({ navigation: await loadNavigation() }),
  staleTime: Number.POSITIVE_INFINITY,
  component: DocsRoute,
})
