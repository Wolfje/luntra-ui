import ScreenProjects from '@examples/screen-projects'
import { createFileRoute } from '@tanstack/react-router'
import { ScreenLayout } from '@/components/ScreenLayout'

const ProjectsRoute = () => (
  <ScreenLayout>
    <ScreenProjects />
  </ScreenLayout>
)

export const Route = createFileRoute('/examples/projects')({
  head: () => ({ meta: [{ title: 'Projects example | Luntra UI' }] }),
  component: ProjectsRoute,
})
