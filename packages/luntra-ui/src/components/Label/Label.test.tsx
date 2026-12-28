import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { Field, FieldLabel } from '../Field/Field'
import { Input } from '../Input/Input'
import { Label } from './Label'

test('names a control by its id, and a click moves to it', async () => {
  const user = userEvent.setup()
  const { container } = render(
    <>
      <Label htmlFor="name">Project name</Label>
      <Input id="name" />
    </>,
  )
  const input = screen.getByRole('textbox', { name: 'Project name' })
  await user.click(screen.getByText('Project name'))
  expect(document.activeElement).toBe(input)
  expect(await axe(container)).toHaveNoViolations()
})

test('names a control that it wraps', async () => {
  const { container } = render(
    <Label>
      <input type="checkbox" />
      Send me a copy
    </Label>,
  )
  expect(screen.getByRole('checkbox', { name: 'Send me a copy' })).toBeDefined()
  expect(await axe(container)).toHaveNoViolations()
})

test('looks the same as a FieldLabel', () => {
  render(
    <Field>
      <Label>One</Label>
      <FieldLabel>Two</FieldLabel>
    </Field>,
  )
  expect(screen.getByText('One').className).toBe(screen.getByText('Two').className)
})
