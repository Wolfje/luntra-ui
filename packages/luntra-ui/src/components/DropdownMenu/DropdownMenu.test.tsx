import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Copy } from 'lucide-react'
import { beforeEach, expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { screenIs } from '../../../test/screen'
import { Button } from '../Button/Button'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from './DropdownMenu'

const onRename = vi.fn()

const Actions = () => (
  <DropdownMenu>
    <DropdownMenuTrigger render={<Button />}>Actions</DropdownMenuTrigger>
    <DropdownMenuContent title="Launch plan">
      <DropdownMenuItem onClick={onRename}>
        Rename
        <DropdownMenuShortcut>Ctrl R</DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuItem disabled>Duplicate</DropdownMenuItem>
      <DropdownMenuSub>
        <DropdownMenuSubTrigger>
          <Copy aria-hidden />
          Export as
        </DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          <DropdownMenuItem>PDF</DropdownMenuItem>
        </DropdownMenuSubContent>
      </DropdownMenuSub>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <DropdownMenuLabel>Show</DropdownMenuLabel>
        <DropdownMenuCheckboxItem defaultChecked>Sidebar</DropdownMenuCheckboxItem>
      </DropdownMenuGroup>
      <DropdownMenuRadioGroup defaultValue="list">
        <DropdownMenuLabel>Layout</DropdownMenuLabel>
        <DropdownMenuRadioItem value="list">List</DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="board">Board</DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
      <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
)

const checkPage = () => axe(document.body, { rules: { region: { enabled: false } } })

beforeEach(() => {
  screenIs('large')
  onRename.mockClear()
})

test('opens with the keyboard, runs an action and returns focus', async () => {
  const user = userEvent.setup()
  render(<Actions />)
  const trigger = screen.getByRole('button', { name: 'Actions' })
  trigger.focus()
  await user.keyboard('{Enter}')

  const menu = await screen.findByRole('menu', { name: 'Actions' })
  const rename = screen.getByRole('menuitem', { name: /^Rename/ })
  await waitFor(() => expect(document.activeElement).toBe(rename))
  expect(await checkPage()).toHaveNoViolations()

  await user.keyboard('{Enter}')
  expect(onRename).toHaveBeenCalledOnce()
  await waitFor(() => expect(menu.isConnected).toBe(false))
  expect(document.activeElement).toBe(trigger)
})

test('a letter moves to the item that starts with it', async () => {
  const user = userEvent.setup()
  render(<Actions />)
  await user.click(screen.getByRole('button', { name: 'Actions' }))
  await screen.findByRole('menu')
  await user.keyboard('b')
  await waitFor(() =>
    expect(document.activeElement).toBe(screen.getByRole('menuitemradio', { name: 'Board' })),
  )
})

test('ticks and choices change, and the menu stays open', async () => {
  const user = userEvent.setup()
  render(<Actions />)
  await user.click(screen.getByRole('button', { name: 'Actions' }))
  const sidebar = await screen.findByRole('menuitemcheckbox', { name: 'Sidebar' })
  expect(sidebar.getAttribute('aria-checked')).toBe('true')
  await user.click(sidebar)
  expect(sidebar.getAttribute('aria-checked')).toBe('false')

  await user.click(screen.getByRole('menuitemradio', { name: 'Board' }))
  expect(screen.getByRole('menuitemradio', { name: 'Board' }).ariaChecked).toBe('true')
  expect(screen.getByRole('menuitemradio', { name: 'List' }).ariaChecked).toBe('false')
  expect(screen.getByRole('group', { name: 'Layout' })).toBeTruthy()
  expect(screen.getByRole('menu')).toBeTruthy()
})

test('arrow keys open and close a sub-menu', async () => {
  const user = userEvent.setup()
  render(<Actions />)
  await user.click(screen.getByRole('button', { name: 'Actions' }))
  await screen.findByRole('menu')
  await user.keyboard('e{ArrowRight}')
  const pdf = await screen.findByRole('menuitem', { name: 'PDF' })
  await waitFor(() => expect(document.activeElement).toBe(pdf))
  expect(screen.queryByRole('menuitem', { name: /Back/ })).toBeNull()
  expect(await checkPage()).toHaveNoViolations()

  await user.keyboard('{ArrowLeft}')
  await waitFor(() => expect(pdf.isConnected).toBe(false))
  expect(document.activeElement).toBe(screen.getByRole('menuitem', { name: 'Export as' }))
})

test('on a small screen, a sub-menu has a way back', async () => {
  screenIs('small')
  const user = userEvent.setup()
  render(<Actions />)
  await user.click(screen.getByRole('button', { name: 'Actions' }))
  await user.click(await screen.findByRole('menuitem', { name: 'Export as' }))
  const back = await screen.findByRole('menuitem', { name: 'Back from Export as' })
  expect(await checkPage()).toHaveNoViolations()

  await user.click(back)
  await waitFor(() => expect(back.isConnected).toBe(false))
  expect(screen.getByRole('menuitem', { name: 'Export as' })).toBeTruthy()
})
