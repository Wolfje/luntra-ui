import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { description, sent } from '../../../test/form'
import { Field, FieldError, FieldLabel } from '../Field/Field'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from './Select'

const inPage = { rules: { region: { enabled: false } } }

const roles = [
  { value: 'viewer', label: 'Viewer' },
  { value: 'editor', label: 'Editor' },
  { value: 'owner', label: 'Owner' },
]

const RoleSelect = ({ error }: { error?: string }) => (
  <form>
    <Field name="role" invalid={Boolean(error)}>
      <FieldLabel>Role</FieldLabel>
      <Select items={roles}>
        <SelectTrigger>
          <SelectValue placeholder="Choose one" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="viewer" description="Can read and comment">
            Viewer
          </SelectItem>
          <SelectItem value="editor">Editor</SelectItem>
          <SelectItem value="owner" disabled>
            Owner
          </SelectItem>
        </SelectContent>
      </Select>
      <FieldError>{error}</FieldError>
    </Field>
  </form>
)

test('shows the label of the choice and sends its value', async () => {
  const user = userEvent.setup()
  render(<RoleSelect />)
  const trigger = screen.getByRole('combobox', { name: 'Role' })
  expect(trigger.textContent).toBe('Choose one')
  expect(await axe(document.body, inPage)).toHaveNoViolations()

  await user.click(trigger)
  const option = await screen.findByRole('option', { name: /^Viewer/ })
  expect(option.textContent).toContain('Can read and comment')
  expect(await axe(document.body, inPage)).toHaveNoViolations()
  await user.click(option)

  expect(trigger.textContent).toBe('Viewer')
  expect(sent()).toEqual([['role', 'viewer']])
})

test('arrow keys move, a letter jumps, Enter picks and Escape closes', async () => {
  const user = userEvent.setup()
  render(<RoleSelect />)
  const trigger = screen.getByRole('combobox', { name: 'Role' })

  await user.tab()
  await user.keyboard('{ArrowDown}')
  await screen.findByRole('listbox')
  await user.keyboard('e')
  await waitFor(() =>
    expect(document.activeElement).toBe(screen.getByRole('option', { name: 'Editor' })),
  )
  await user.keyboard('{Enter}')
  await waitFor(() => expect(trigger.textContent).toBe('Editor'))

  await user.keyboard('{ArrowDown}')
  await screen.findByRole('listbox')
  await user.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
  expect(trigger.textContent).toBe('Editor')
})

test('typing a letter changes the choice while the list is closed', async () => {
  const user = userEvent.setup()
  render(<RoleSelect />)
  await user.tab()
  await user.keyboard('v')
  await waitFor(() => expect(screen.getByRole('combobox').textContent).toBe('Viewer'))
})

test('shows an error', async () => {
  render(<RoleSelect error="Choose a role to continue." />)
  const trigger = screen.getByRole('combobox', { name: 'Role' })
  expect(trigger.getAttribute('aria-invalid')).toBe('true')
  expect(description(trigger)).toBe('Choose a role to continue.')
  expect(await axe(document.body, inPage)).toHaveNoViolations()
})

test('names groups, and takes several choices', async () => {
  const user = userEvent.setup()
  render(
    <Select multiple defaultValue={['ams']} defaultOpen>
      <SelectTrigger aria-label="Cities">
        <SelectValue>{(cities: string[]) => `${cities.length} chosen`}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Europe</SelectLabel>
          <SelectItem value="ams">Amsterdam</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Asia</SelectLabel>
          <SelectItem value="tok">Tokyo</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>,
  )
  const asia = await screen.findByRole('group', { name: 'Asia' })
  await user.click(within(asia).getByRole('option', { name: 'Tokyo' }))
  expect(screen.getByText('2 chosen')).toBeDefined()
  expect(await axe(document.body, inPage)).toHaveNoViolations()
})
