import ScreenProjects from '@examples/screen-projects'
import { createFileRoute } from '@tanstack/react-router'
import { ScreenLayout } from '@/components/ScreenLayout'
import { pageMeta } from '@/lib/page-meta'

const ProjectsRoute = () => (
  <ScreenLayout>
    <ScreenProjects />
  </ScreenLayout>
)

export const Route = createFileRoute('/examples/projects')({
  head: () => ({
    meta: pageMeta({
      title: 'Projects example',
      description: 'A list of projects to search, sort and filter, built with Luntra UI.',
      path: '/examples/projects',
    }),
  }),
  component: ProjectsRoute,
})
