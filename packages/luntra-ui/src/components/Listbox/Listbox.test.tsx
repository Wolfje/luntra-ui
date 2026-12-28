import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxLabel,
  ListboxList,
} from './Listbox'

const chosen = () =>
  screen.getAllByRole('option', { selected: true }).map((option) => option.textContent)

test('one choice follows the arrow keys', async () => {
  const user = userEvent.setup()
  const { container } = render(
    <Listbox defaultValue="Drafts">
      <ListboxLabel>Folder</ListboxLabel>
      <ListboxList>
        <ListboxGroup>
          <ListboxGroupLabel>Mine</ListboxGroupLabel>
          <ListboxItem value="Drafts">Drafts</ListboxItem>
          <ListboxItem value="Archive">Archive</ListboxItem>
        </ListboxGroup>
        <ListboxGroup>
          <ListboxGroupLabel>Shared</ListboxGroupLabel>
          <ListboxItem value="Marketing" disabled>
            Marketing
          </ListboxItem>
        </ListboxGroup>
      </ListboxList>
    </Listbox>,
  )
  expect(screen.getByRole('listbox', { name: 'Folder' })).toBeDefined()
  expect(screen.getByRole('group', { name: 'Shared' })).toBeDefined()
  expect(chosen()).toEqual(['Drafts'])
  expect(await axe(container)).toHaveNoViolations()

  await user.tab()
  await user.keyboard('{ArrowDown}')
  await waitFor(() => expect(chosen()).toEqual(['Archive']))
})

test('takes several choices, and Shift picks a row of them', async () => {
  const user = userEvent.setup()
  const onValueChange = vi.fn()
  const { container } = render(
    <Listbox multiple onValueChange={onValueChange}>
      <ListboxLabel>Labels</ListboxLabel>
      <ListboxList>
        {['Design', 'Mobile', 'Research', 'Billing'].map((label) => (
          <ListboxItem key={label} value={label}>
            {label}
          </ListboxItem>
        ))}
      </ListboxList>
    </Listbox>,
  )
  await user.click(screen.getByRole('option', { name: 'Design' }))
  await user.keyboard('{Shift>}')
  await user.click(screen.getByRole('option', { name: 'Research' }))
  await user.keyboard('{/Shift}')

  expect(chosen()).toEqual(['Design', 'Mobile', 'Research'])
  expect(onValueChange.mock.lastCall?.[0]).toEqual(['Design', 'Mobile', 'Research'])
  expect(await axe(container)).toHaveNoViolations()

  await user.keyboard('{ArrowDown}')
  await user.keyboard(' ')
  expect(chosen()).toEqual(['Design', 'Mobile', 'Research', 'Billing'])
})
