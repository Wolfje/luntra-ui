import ScreenSettings from '@examples/screen-settings'
import { createFileRoute } from '@tanstack/react-router'
import { ScreenLayout } from '@/components/ScreenLayout'

const SettingsRoute = () => (
  <ScreenLayout>
    <ScreenSettings />
  </ScreenLayout>
)

export const Route = createFileRoute('/examples/settings')({
  head: () => ({ meta: [{ title: 'Settings example | Luntra UI' }] }),
  component: SettingsRoute,
})
