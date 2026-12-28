import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { description, sent } from '../../../test/form'
import { Field, FieldDescription, FieldLabel } from '../Field/Field'
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from './NativeSelect'

const zones = (
  <NativeSelect defaultValue="ams">
    <NativeSelectOptGroup label="Europe">
      <NativeSelectOption value="ams">Amsterdam</NativeSelectOption>
      <NativeSelectOption value="lon">London</NativeSelectOption>
    </NativeSelectOptGroup>
    <NativeSelectOptGroup label="Asia">
      <NativeSelectOption value="tok" disabled>
        Tokyo
      </NativeSelectOption>
    </NativeSelectOptGroup>
  </NativeSelect>
)

test('works in a Field and sends its value', async () => {
  const user = userEvent.setup()
  const { container } = render(
    <form>
      <Field name="zone">
        <FieldLabel>Time zone</FieldLabel>
        {zones}
        <FieldDescription>Used for deadlines.</FieldDescription>
      </Field>
    </form>,
  )
  const select = screen.getByRole('combobox', { name: 'Time zone' })
  expect(description(select)).toBe('Used for deadlines.')
  expect(sent()).toEqual([['zone', 'ams']])

  await user.selectOptions(select, 'London')

  expect(sent()).toEqual([['zone', 'lon']])
  expect(await axe(container)).toHaveNoViolations()
})

test('has groups and options that cannot be chosen', () => {
  render(zones)
  expect(screen.getByRole('group', { name: 'Europe' })).toBeDefined()
  expect(screen.getByRole<HTMLOptionElement>('option', { name: 'Tokyo' }).disabled).toBe(true)
})

test('works in a plain form with a label, and shows an error', async () => {
  const { container } = render(
    <form>
      <label htmlFor="role">Role</label>
      <NativeSelect id="role" name="role" aria-invalid defaultValue="Viewer">
        <NativeSelectOption>Editor</NativeSelectOption>
        <NativeSelectOption>Viewer</NativeSelectOption>
      </NativeSelect>
    </form>,
  )
  expect(sent()).toEqual([['role', 'Viewer']])
  expect(screen.getByRole('combobox', { name: 'Role' }).getAttribute('aria-invalid')).toBe('true')
  expect(await axe(container)).toHaveNoViolations()
})
