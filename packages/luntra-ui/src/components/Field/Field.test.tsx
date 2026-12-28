import { Form } from '@base-ui/react/form'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { Input } from '../Input/Input'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from './Field'

/** The text a screen reader adds after a control's name. */
const description = (control: HTMLElement) => {
  const ids = control.getAttribute('aria-describedby')?.split(' ') ?? []
  return ids.map((id) => document.getElementById(id)?.textContent).join(' ')
}

test('links the label and help text to the control without any ids', async () => {
  const user = userEvent.setup()
  const { container } = render(
    <Field>
      <FieldLabel>Team name</FieldLabel>
      <Input />
      <FieldDescription>Shown on every project.</FieldDescription>
    </Field>,
  )

  const input = screen.getByRole('textbox', { name: 'Team name' })
  expect(description(input)).toBe('Shown on every project.')
  await user.click(screen.getByText('Team name'))
  expect(document.activeElement).toBe(input)
  expect(await axe(container)).toHaveNoViolations()
})

test('shows an error, marks the control invalid and reads the error with it', async () => {
  const field = (error?: string) => (
    <Field invalid={Boolean(error)}>
      <FieldLabel>Web address</FieldLabel>
      <Input />
      <FieldError>{error}</FieldError>
    </Field>
  )
  const { container, rerender } = render(field())
  const input = screen.getByRole('textbox', { name: 'Web address' })
  expect(input.getAttribute('aria-invalid')).toBeNull()
  expect(container.querySelector('svg')).toBeNull()

  rerender(field('Add an ending, like acme.com.'))

  expect(input.getAttribute('aria-invalid')).toBe('true')
  expect(description(input)).toBe('Add an ending, like acme.com.')
  expect(await axe(container)).toHaveNoViolations()
})

test("shows the browser's own message when a required field is left empty", async () => {
  const user = userEvent.setup()
  render(
    <Field validationMode="onBlur">
      <FieldLabel>Project name</FieldLabel>
      <Input required />
      <FieldError match="valueMissing">Give the project a name.</FieldError>
    </Field>,
  )
  const input = screen.getByRole('textbox', { name: 'Project name' })
  expect(screen.queryByText('Give the project a name.')).toBeNull()

  await user.type(input, 'A')
  await user.clear(input)
  await user.tab()

  expect(await screen.findByText('Give the project a name.')).toBeDefined()
})

test('names a group of fields by its legend', async () => {
  const { container } = render(
    <FieldSet>
      <FieldLegend>New project</FieldLegend>
      <FieldGroup>
        <Field orientation="responsive">
          <FieldContent>
            <FieldLabel>Language</FieldLabel>
            <FieldDescription>Used in menus and emails.</FieldDescription>
          </FieldContent>
          <Input />
        </Field>
        <FieldSeparator>Or continue with email</FieldSeparator>
      </FieldGroup>
    </FieldSet>,
  )

  expect(screen.getByRole('group', { name: 'New project' })).toBeDefined()
  expect(description(screen.getByRole('textbox', { name: 'Language' }))).toBe(
    'Used in menus and emails.',
  )
  expect(await axe(container)).toHaveNoViolations()
})

test('an empty error shows the message of the form around it', () => {
  render(
    <Form errors={{ address: 'This address is taken.' }}>
      <Field name="address">
        <FieldLabel>Web address</FieldLabel>
        <Input />
        <FieldError />
      </Field>
    </Form>,
  )
  expect(screen.getByText('This address is taken.')).toBeTruthy()
})
