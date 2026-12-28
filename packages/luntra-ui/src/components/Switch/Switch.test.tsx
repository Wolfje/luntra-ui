import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { description, sent } from '../../../test/form'
import { Field, FieldContent, FieldDescription, FieldLabel } from '../Field/Field'
import { Switch } from './Switch'

test('works in a horizontal Field', async () => {
  const user = userEvent.setup()
  const { container } = render(
    <form>
      <Field orientation="horizontal" name="codes">
        <FieldContent>
          <FieldLabel>Two-step sign-in</FieldLabel>
          <FieldDescription>Ask for a code on new devices.</FieldDescription>
        </FieldContent>
        <Switch />
      </Field>
    </form>,
  )
  const control = screen.getByRole('switch', { name: 'Two-step sign-in' })
  expect(description(control)).toBe('Ask for a code on new devices.')
  expect(await axe(container)).toHaveNoViolations()

  await user.click(screen.getByText('Two-step sign-in'))
  expect(control.getAttribute('aria-checked')).toBe('true')
  expect(sent()).toEqual([['codes', 'on']])
  expect(await axe(container)).toHaveNoViolations()

  await user.keyboard(' ')
  expect(control.getAttribute('aria-checked')).toBe('false')
})

test('a disabled one stays as it is', async () => {
  const user = userEvent.setup()
  const { container } = render(<Switch aria-label="Beta features" disabled />)
  await user.click(screen.getByRole('switch'))
  expect(screen.getByRole('switch').getAttribute('aria-checked')).toBe('false')
  expect(await axe(container)).toHaveNoViolations()
})
