import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ComponentProps } from 'react'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { description, sent } from '../../../test/form'
import { Field, FieldDescription, FieldLabel } from '../Field/Field'
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldScrubArea,
} from './NumberField'

const Seats = (props: ComponentProps<typeof NumberField>) => (
  <form>
    <Field name="seats">
      <NumberField defaultValue={5} min={1} max={50} locale="en" {...props}>
        <NumberFieldScrubArea>
          <FieldLabel>Seats</FieldLabel>
        </NumberFieldScrubArea>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <FieldDescription>From 1 to 50.</FieldDescription>
    </Field>
  </form>
)

test('steps with its buttons and keys, and sends the number', async () => {
  const user = userEvent.setup()
  const { container } = render(<Seats />)
  const input = screen.getByRole<HTMLInputElement>('textbox', { name: 'Seats' })
  expect(description(input)).toBe('From 1 to 50.')
  expect(input.inputMode).toBe('numeric')
  expect(await axe(container)).toHaveNoViolations()

  await user.click(screen.getByRole('button', { name: 'More' }))
  expect(input.value).toBe('6')
  await user.click(screen.getByRole('button', { name: 'Less' }))
  await user.click(input)
  await user.keyboard('{ArrowUp}{Shift>}{ArrowUp}{/Shift}')
  expect(input.value).toBe('16')
  expect(sent()).toEqual([['seats', '16']])
})

test('stays between the lowest and highest value', async () => {
  const user = userEvent.setup()
  render(<Seats />)
  const input = screen.getByRole<HTMLInputElement>('textbox', { name: 'Seats' })
  await user.clear(input)
  await user.type(input, '80')
  await user.tab()
  expect(input.value).toBe('50')
  expect(screen.getByRole('button', { name: 'More' }).hasAttribute('data-disabled')).toBe(true)
})

test('counts on while a button is held', async () => {
  render(<Seats />)
  const input = screen.getByRole<HTMLInputElement>('textbox', { name: 'Seats' })
  const more = screen.getByRole('button', { name: 'More' })
  fireEvent.pointerDown(more, { button: 0, pointerType: 'mouse' })
  await waitFor(() => expect(Number(input.value)).toBeGreaterThan(8), { timeout: 2000 })
  fireEvent.pointerUp(window, { pointerType: 'mouse' })
})

test('shows a currency or unit', () => {
  render(<Seats defaultValue={24} max={500} format={{ style: 'currency', currency: 'EUR' }} />)
  expect(screen.getByRole<HTMLInputElement>('textbox').value).toBe('€24.00')
})

test('cannot be changed while disabled', async () => {
  const user = userEvent.setup()
  const { container } = render(<Seats disabled />)
  await user.click(screen.getByRole('button', { name: 'More' }))
  expect(screen.getByRole<HTMLInputElement>('textbox').value).toBe('5')
  expect(await axe(container)).toHaveNoViolations()
})
