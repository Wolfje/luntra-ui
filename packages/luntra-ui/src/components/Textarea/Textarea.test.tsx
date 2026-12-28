import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { description, sent } from '../../../test/form'
import { Field, FieldDescription, FieldError, FieldLabel } from '../Field/Field'
import { Textarea } from './Textarea'

test('works in a Field and sends its text', async () => {
  const user = userEvent.setup()
  const { container } = render(
    <form>
      <Field name="notes">
        <FieldLabel>Notes</FieldLabel>
        <Textarea />
        <FieldDescription>Only your team sees this.</FieldDescription>
      </Field>
    </form>,
  )
  const textarea = screen.getByRole('textbox', { name: 'Notes' })
  expect(textarea.tagName).toBe('TEXTAREA')
  expect(description(textarea)).toBe('Only your team sees this.')

  await user.type(textarea, 'Ship it{Enter}on Monday')

  expect(sent()).toEqual([['notes', 'Ship it\non Monday']])
  expect(await axe(container)).toHaveNoViolations()
})

test('shows an error and can be disabled', async () => {
  const { container, rerender } = render(
    <Field invalid>
      <FieldLabel>Reason</FieldLabel>
      <Textarea />
      <FieldError>Say why, so the team can help.</FieldError>
    </Field>,
  )
  const textarea = screen.getByRole('textbox', { name: 'Reason' })
  expect(textarea.getAttribute('aria-invalid')).toBe('true')
  expect(description(textarea)).toBe('Say why, so the team can help.')
  expect(await axe(container)).toHaveNoViolations()

  rerender(<Textarea aria-label="Locked note" defaultValue="Closed" disabled />)
  expect(screen.getByRole<HTMLTextAreaElement>('textbox').disabled).toBe(true)
})
