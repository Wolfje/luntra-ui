import ScreenDashboard from '@examples/screen-dashboard'
import { createFileRoute } from '@tanstack/react-router'
import { ScreenLayout } from '@/components/ScreenLayout'
import { pageMeta } from '@/lib/page-meta'

const DashboardRoute = () => (
  <ScreenLayout>
    <ScreenDashboard />
  </ScreenLayout>
)

export const Route = createFileRoute('/examples/dashboard')({
  head: () => ({
    meta: pageMeta({
      title: 'Dashboard example',
      description: 'Key numbers and charts of visitors on one screen, built with Luntra UI.',
      path: '/examples/dashboard',
    }),
  }),
  component: DashboardRoute,
})
