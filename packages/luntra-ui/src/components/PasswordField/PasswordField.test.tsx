import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { description, sent } from '../../../test/form'
import { Field, FieldLabel } from '../Field/Field'
import {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldRule,
  PasswordFieldRules,
  PasswordFieldToggle,
} from './PasswordField'

const NewPassword = () => {
  const [password, setPassword] = useState('')
  return (
    <form>
      <Field name="password">
        <FieldLabel>New password</FieldLabel>
        <PasswordField>
          <PasswordFieldGroup>
            <PasswordFieldInput
              autoComplete="new-password"
              value={password}
              onValueChange={setPassword}
            />
            <PasswordFieldToggle />
          </PasswordFieldGroup>
        </PasswordField>
        <PasswordFieldRules>
          <PasswordFieldRule met={password.length >= 12}>12 characters or more</PasswordFieldRule>
          <PasswordFieldRule met={/\d/.test(password)}>A number</PasswordFieldRule>
        </PasswordFieldRules>
      </Field>
    </form>
  )
}

test('shows and hides the password', async () => {
  const user = userEvent.setup()
  const { container } = render(<NewPassword />)
  const input = screen.getByLabelText<HTMLInputElement>('New password')
  const toggle = screen.getByRole('button', { name: 'Show password' })
  expect(input.type).toBe('password')
  expect(input.autocomplete).toBe('new-password')
  expect(await axe(container)).toHaveNoViolations()

  await user.click(toggle)

  expect(input.type).toBe('text')
  expect(toggle.getAttribute('aria-pressed')).toBe('true')
  expect(await axe(container)).toHaveNoViolations()
})

test('takes a pasted password and says which rules are met', async () => {
  const user = userEvent.setup()
  render(<NewPassword />)
  const input = screen.getByLabelText<HTMLInputElement>('New password')
  expect(description(input)).toBe('12 characters or more, not met yetA number, not met yet')

  await user.click(input)
  await user.paste('paperboat7')

  expect(sent()).toEqual([['password', 'paperboat7']])
  expect(screen.getAllByRole('listitem').map((rule) => rule.textContent)).toEqual([
    '12 characters or more, not met yet',
    'A number, met',
  ])
})
