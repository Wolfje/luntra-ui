import ScreenDashboard from '@examples/screen-dashboard'
import { createFileRoute } from '@tanstack/react-router'
import { ScreenLayout } from '@/components/ScreenLayout'

const DashboardRoute = () => (
  <ScreenLayout>
    <ScreenDashboard />
  </ScreenLayout>
)

export const Route = createFileRoute('/examples/dashboard')({
  head: () => ({ meta: [{ title: 'Dashboard example | Luntra UI' }] }),
  component: DashboardRoute,
})
