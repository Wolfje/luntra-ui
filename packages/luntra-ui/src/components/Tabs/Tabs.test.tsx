import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './Tabs'

function ProjectTabs() {
  return (
    <Tabs defaultValue="overview">
      <TabsList aria-label="Project">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Four people are working on this project.</TabsContent>
      <TabsContent value="activity">Ada published version 12 yesterday.</TabsContent>
      <TabsContent value="settings">Rename, transfer or delete the project.</TabsContent>
    </Tabs>
  )
}

test('shows the panel of the chosen tab, named by that tab', async () => {
  const user = userEvent.setup()
  const { container } = render(<ProjectTabs />)

  expect(screen.getByRole('tabpanel', { name: 'Overview' }).textContent).toContain('Four people')
  expect(await axe(container)).toHaveNoViolations()

  await user.click(screen.getByRole('tab', { name: 'Activity' }))

  expect(screen.getByRole('tabpanel', { name: 'Activity' }).textContent).toContain('version 12')
  expect(screen.queryByText(/Four people/)).toBeNull()
  expect(await axe(container)).toHaveNoViolations()
})

test('arrow keys, Home and End move between tabs and show their panels', async () => {
  const user = userEvent.setup()
  render(<ProjectTabs />)
  const selected = () => screen.getByRole('tab', { selected: true }).textContent

  await user.tab()
  await user.keyboard('{ArrowRight}')
  expect(selected()).toBe('Activity')
  await user.keyboard('{End}')
  expect(selected()).toBe('Settings')
  await user.keyboard('{ArrowRight}')
  expect(selected()).toBe('Overview')
  await user.keyboard('{ArrowLeft}')
  expect(selected()).toBe('Settings')
  await user.keyboard('{Home}')
  expect(selected()).toBe('Overview')
  expect(screen.getByRole('tabpanel', { name: 'Overview' })).toBeDefined()
})
