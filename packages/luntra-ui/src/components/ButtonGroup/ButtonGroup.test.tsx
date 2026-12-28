import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { screenIs } from '../../../test/screen'
import { Button } from '../Button/Button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../DropdownMenu/DropdownMenu'
import { Input } from '../Input/Input'
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from './ButtonGroup'

beforeEach(() => screenIs('large'))

test('joins text, an input and a button under one name', async () => {
  const { container } = render(
    <ButtonGroup aria-label="Workspace address" className="flex">
      <ButtonGroupText>https://</ButtonGroupText>
      <Input aria-label="Address" />
      <Button variant="outline">Copy</Button>
    </ButtonGroup>,
  )
  const group = screen.getByRole('group', { name: 'Workspace address' })
  expect(group.children).toHaveLength(3)
  expect(group.className).toContain('*:first:rounded-l-control')
  expect(await axe(container)).toHaveNoViolations()
})

test('can be vertical', () => {
  render(
    <ButtonGroup orientation="vertical" aria-label="Zoom">
      <Button>In</Button>
      <Button>Out</Button>
    </ButtonGroup>,
  )
  expect(screen.getByRole('group', { name: 'Zoom' }).className).toContain('flex-col')
})

test('works as a split button, with a menu on its second half', async () => {
  const user = userEvent.setup()
  const onPublish = vi.fn()
  const onSchedule = vi.fn()
  render(
    <ButtonGroup aria-label="Publish">
      <Button onClick={onPublish}>Publish now</Button>
      <ButtonGroupSeparator />
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button size="icon" aria-label="More ways to publish" />} />
        <DropdownMenuContent>
          <DropdownMenuItem onClick={onSchedule}>Schedule</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>,
  )
  await user.click(screen.getByRole('button', { name: 'Publish now' }))
  expect(onPublish).toHaveBeenCalledOnce()

  await user.click(screen.getByRole('button', { name: 'More ways to publish' }))
  const schedule = await screen.findByRole('menuitem', { name: 'Schedule' })
  expect(await axe(document.body, { rules: { region: { enabled: false } } })).toHaveNoViolations()
  await user.click(schedule)
  expect(onSchedule).toHaveBeenCalledOnce()
  await waitFor(() => expect(schedule.isConnected).toBe(false))
})
