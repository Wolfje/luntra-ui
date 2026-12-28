import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { screenIs } from '../../../test/screen'
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from './ContextMenu'

beforeEach(() => screenIs('large'))

const File = () => (
  <ContextMenu>
    <ContextMenuTrigger render={<button type="button" />}>Launch plan</ContextMenuTrigger>
    <ContextMenuContent title="Launch plan">
      <ContextMenuItem>
        Rename
        <ContextMenuShortcut>F2</ContextMenuShortcut>
      </ContextMenuItem>
      <ContextMenuSub>
        <ContextMenuSubTrigger>Move to</ContextMenuSubTrigger>
        <ContextMenuSubContent>
          <ContextMenuItem>Drafts</ContextMenuItem>
        </ContextMenuSubContent>
      </ContextMenuSub>
      <ContextMenuSeparator />
      <ContextMenuGroup>
        <ContextMenuLabel>Marks</ContextMenuLabel>
        <ContextMenuCheckboxItem checked>Pinned</ContextMenuCheckboxItem>
      </ContextMenuGroup>
      <ContextMenuRadioGroup value="red">
        <ContextMenuRadioItem value="red">Red</ContextMenuRadioItem>
      </ContextMenuRadioGroup>
    </ContextMenuContent>
  </ContextMenu>
)

test('a right-click opens the menu and marks what it belongs to', async () => {
  const user = userEvent.setup()
  render(<File />)
  const file = screen.getByRole('button', { name: 'Launch plan' })
  await user.click(file)
  expect(screen.queryByRole('menu')).toBeNull()

  fireEvent.contextMenu(file)
  const menu = await screen.findByRole('menu', { name: 'Launch plan' })
  expect(file.hasAttribute('data-popup-open')).toBe(true)
  expect(screen.getByRole('menuitemcheckbox', { name: 'Pinned' }).ariaChecked).toBe('true')
  expect(screen.getByRole('menuitemradio', { name: 'Red' }).ariaChecked).toBe('true')
  expect(await axe(document.body, { rules: { region: { enabled: false } } })).toHaveNoViolations()

  await user.keyboard('{Escape}')
  await waitFor(() => expect(menu.isConnected).toBe(false))
  expect(file.hasAttribute('data-popup-open')).toBe(false)
})
