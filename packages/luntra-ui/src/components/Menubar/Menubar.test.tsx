import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { screenIs } from '../../../test/screen'
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from './Menubar'

beforeEach(() => screenIs('large'))

const Bar = () => (
  <Menubar aria-label="Project">
    <MenubarMenu>
      <MenubarTrigger>File</MenubarTrigger>
      <MenubarContent>
        <MenubarItem>
          New
          <MenubarShortcut>Ctrl N</MenubarShortcut>
        </MenubarItem>
        <MenubarSub>
          <MenubarSubTrigger>Export as</MenubarSubTrigger>
          <MenubarSubContent>
            <MenubarItem>PDF</MenubarItem>
          </MenubarSubContent>
        </MenubarSub>
      </MenubarContent>
    </MenubarMenu>
    <MenubarMenu>
      <MenubarTrigger>View</MenubarTrigger>
      <MenubarContent>
        <MenubarRadioGroup value="list">
          <MenubarLabel>Layout</MenubarLabel>
          <MenubarRadioItem value="list">List</MenubarRadioItem>
        </MenubarRadioGroup>
        <MenubarSeparator />
        <MenubarGroup>
          <MenubarLabel>Show</MenubarLabel>
          <MenubarCheckboxItem checked>Sidebar</MenubarCheckboxItem>
        </MenubarGroup>
      </MenubarContent>
    </MenubarMenu>
  </Menubar>
)

test('Left and Right move between the menus', async () => {
  const user = userEvent.setup()
  render(<Bar />)
  expect(screen.getByRole('menubar', { name: 'Project' })).toBeTruthy()
  await user.tab()
  const file = screen.getByRole('menuitem', { name: 'File' })
  expect(document.activeElement).toBe(file)
  await user.keyboard('{ArrowRight}')
  await waitFor(() => expect(document.activeElement?.textContent).toBe('View'))
  await user.keyboard('{ArrowLeft}{ArrowDown}')
  await screen.findByRole('menu', { name: 'File' })
  await waitFor(() => expect(document.activeElement?.textContent).toContain('New'))
  expect(await axe(document.body, { rules: { region: { enabled: false } } })).toHaveNoViolations()

  await user.keyboard('{ArrowRight}')
  await screen.findByRole('menu', { name: 'View' })
  await waitFor(() => expect(screen.queryByRole('menu', { name: 'File' })).toBeNull())
})

test('once a menu is open, pointing at the next opens it', async () => {
  const user = userEvent.setup()
  render(<Bar />)
  await user.click(screen.getByRole('menuitem', { name: 'File' }))
  await screen.findByRole('menu', { name: 'File' })
  await waitFor(() =>
    expect(screen.getByRole('menubar').hasAttribute('data-has-submenu-open')).toBe(true),
  )
  const view = screen.getByRole('menuitem', { name: 'View' })
  fireEvent.pointerEnter(view, { pointerType: 'mouse' })
  fireEvent.mouseEnter(view)
  expect(await screen.findByRole('menu', { name: 'View' })).toBeTruthy()
})
