import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ComponentProps, SubmitEvent } from 'react'
import { expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { Field, FieldDescription, FieldLabel } from '../Field/Field'
import { OTPField, OTPFieldInput, OTPFieldSeparator } from './OTPField'

const Code = (props: Partial<ComponentProps<typeof OTPField>>) => (
  <Field name="code">
    <FieldLabel>Code from your email</FieldLabel>
    <OTPField length={4} {...props}>
      <OTPFieldInput />
      <OTPFieldInput aria-label="Character 2 of 4" />
      <OTPFieldSeparator />
      <OTPFieldInput aria-label="Character 3 of 4" />
      <OTPFieldInput aria-label="Character 4 of 4" />
    </OTPField>
    <FieldDescription>Type or paste the 4 digits.</FieldDescription>
  </Field>
)
const boxes = () => screen.getAllByRole<HTMLInputElement>('textbox')
const text = () => boxes().map((box) => box.value)

test('typing moves on, Backspace moves back, and phones know what it is for', async () => {
  const user = userEvent.setup()
  const { container } = render(<Code />)
  const [first, second, third] = boxes()
  expect(screen.getByRole('textbox', { name: 'Code from your email' })).toBe(first)
  expect(first?.autocomplete).toBe('one-time-code')
  expect(first?.inputMode).toBe('numeric')
  expect(await axe(container)).toHaveNoViolations()

  await user.click(first as HTMLElement)
  await user.keyboard('42')
  expect(text()).toEqual(['4', '2', '', ''])
  expect(document.activeElement).toBe(third)

  await user.keyboard('{Backspace}')
  expect(document.activeElement).toBe(second)
  await user.keyboard('{Backspace}')
  expect(document.activeElement).toBe(first)
})

test('pasting fills every box and sends the form', async () => {
  const user = userEvent.setup()
  const submit = vi.fn((event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    return new FormData(event.currentTarget).get('code')
  })
  render(
    <form onSubmit={submit}>
      <Code autoSubmit />
    </form>,
  )
  await user.click(boxes()[0] as HTMLElement)
  await user.paste('42 79')

  expect(text()).toEqual(['4', '2', '7', '9'])
  await waitFor(() => expect(submit).toHaveReturnedWith('4279'))
})

test('can hide the code and be disabled', async () => {
  const { container } = render(<Code mask disabled defaultValue="4279" />)
  const inputs = [...container.querySelectorAll<HTMLInputElement>('input[type=password]')]
  expect(inputs).toHaveLength(4)
  expect(inputs.every((input) => input.disabled)).toBe(true)
  expect(await axe(container)).toHaveNoViolations()
})
