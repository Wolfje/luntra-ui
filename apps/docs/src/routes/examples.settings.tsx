import ScreenSettings from '@examples/screen-settings'
import { createFileRoute } from '@tanstack/react-router'
import { ScreenLayout } from '@/components/ScreenLayout'
import { pageMeta } from '@/lib/page-meta'

const SettingsRoute = () => (
  <ScreenLayout>
    <ScreenSettings />
  </ScreenLayout>
)

export const Route = createFileRoute('/examples/settings')({
  head: () => ({
    meta: pageMeta({
      title: 'Settings example',
      description: 'Forms, choices and switches on one settings screen, built with Luntra UI.',
      path: '/examples/settings',
    }),
  }),
  component: SettingsRoute,
})
