import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { description, sent } from '../../../test/form'
import { screenIs } from '../../../test/screen'
import { Field, FieldDescription, FieldError, FieldLabel } from '../Field/Field'
import { Form } from '../Form/Form'
import { DatePicker, type DatePickerProps } from './DatePicker'

beforeEach(() => {
  screenIs('large')
  vi.useFakeTimers({ now: new Date(2026, 11, 28, 12), toFake: ['Date'] })
})
afterEach(() => vi.useRealTimers())

const Due = (props: DatePickerProps) => (
  <form>
    <Field name="due">
      <FieldLabel>Due date</FieldLabel>
      <DatePicker locale="en-GB" {...props} />
      <FieldDescription>Your team sees this.</FieldDescription>
    </Field>
  </form>
)
const field = () => screen.getByRole('button', { name: /^Due date/ })
const popup = () => screen.findByRole('dialog', { name: 'Due date' })
const day = (name: RegExp) => screen.getByRole('button', { name })

test.each(['large', 'small'] as const)('picks a day on a %s screen', async (size) => {
  screenIs(size)
  const user = userEvent.setup()
  render(<Due defaultValue="2026-12-17" />)
  expect(field().textContent).toBe('17 Dec 2026')
  expect(screen.getByRole('button', { name: 'Due date 17 Dec 2026' })).toBeTruthy()
  expect(description(field())).toBe('Your team sees this.')
  expect(sent()).toEqual([['due', '2026-12-17']])

  await user.click(screen.getByText('Due date'))
  await popup()
  expect(await axe(document.body, { rules: { region: { enabled: false } } })).toHaveNoViolations()
  await user.click(day(/18 December/))
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  expect(field().textContent).toBe('18 Dec 2026')
  expect(sent()).toEqual([['due', '2026-12-18']])
})

test('the keyboard starts at the chosen day and comes back to the field', async () => {
  const user = userEvent.setup()
  render(<Due defaultValue="2026-12-17" />)
  await user.tab()
  expect(document.activeElement).toBe(field())
  await user.keyboard('{Enter}')
  await waitFor(() =>
    expect(document.activeElement?.getAttribute('aria-label')).toBe('Thursday, 17 December 2026'),
  )
  await user.keyboard('{ArrowRight}{Enter}')
  await waitFor(() => expect(document.activeElement).toBe(field()))
  expect(field().textContent).toBe('18 Dec 2026')
})

test('picks a range with a preset or two days', async () => {
  const user = userEvent.setup()
  const onValueChange = vi.fn()
  render(
    <Due
      mode="range"
      onValueChange={onValueChange}
      presets={[{ label: 'This week', value: { from: '2026-12-28', to: '2027-01-03' } }]}
    />,
  )
  expect(field().textContent).toBe('Choose a date')
  expect(sent()).toEqual([['due', '']])
  await user.click(field())
  await popup()
  await user.click(day(/This week/))
  expect(sent()).toEqual([['due', '2026-12-28/2027-01-03']])
  expect(field().textContent).toMatch(/28 Dec 2026.*3 Jan 2027/)

  await user.click(field())
  await popup()
  await user.click(day(/ 1 December/))
  await user.click(day(/ 3 December/))
  expect(onValueChange).toHaveBeenLastCalledWith({ from: '2026-12-01', to: '2026-12-03' })
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
})

test('a time is typed or stepped', async () => {
  const user = userEvent.setup()
  render(<Due mode="datetime" defaultValue="2026-12-29T09:30" />)
  expect(field().textContent).toBe('29 Dec 2026, 09:30')
  await user.click(field())
  const time = within(await popup()).getByRole<HTMLInputElement>('textbox', { name: 'Time' })
  expect(time.value).toBe('09:30')

  await user.click(time)
  await user.keyboard('{ArrowUp}{ArrowUp}')
  expect(sent()).toEqual([['due', '2026-12-29T10:00']])
  for (const [typed, expected] of [
    ['1430', '14:30'],
    ['9', '09:00'],
    ['9.15 pm', '21:15'],
    ['12am', '00:00'],
    ['nonsense', '00:00'],
    ['25:00', '00:00'],
  ]) {
    await user.clear(time)
    await user.type(time, `${typed}{Enter}`)
    expect(time.value).toBe(expected)
  }
  await user.keyboard('{ArrowDown}')
  expect(sent()).toEqual([['due', '2026-12-29T23:45']])

  await user.click(day(/30 December/))
  expect(sent()).toEqual([['due', '2026-12-30T23:45']])
  expect(screen.getByRole('dialog')).toBeTruthy()
})

test('a time set before the day waits for it, in the clock of the language', async () => {
  const user = userEvent.setup()
  const onValueChange = vi.fn()
  render(<Due mode="datetime" locale="en-US" onValueChange={onValueChange} />)
  await user.click(field())
  const time = within(await popup()).getByRole<HTMLInputElement>('textbox', { name: 'Time' })
  await user.clear(time)
  await user.type(time, '2:30 pm{Enter}')
  expect(time.value).toMatch(/^2:30\sPM$/)
  expect(onValueChange).not.toHaveBeenCalled()
  await user.click(day(/December 30/))
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith('2026-12-30T14:30')
})

test('can be emptied', async () => {
  const user = userEvent.setup()
  const onValueChange = vi.fn()
  render(<Due defaultValue="2026-12-17" showClear onValueChange={onValueChange} />)
  await user.click(field())
  await popup()
  await user.click(day(/Clear/))
  expect(onValueChange).toHaveBeenCalledWith(null)
  expect(sent()).toEqual([['due', '']])
})

test('a required field shows its error and gets the focus', async () => {
  const user = userEvent.setup()
  const onFormSubmit = vi.fn()
  render(
    <Form onFormSubmit={onFormSubmit}>
      <Field name="due">
        <FieldLabel>Due date</FieldLabel>
        <DatePicker locale="en-GB" required />
        <FieldError match="valueMissing">Choose a day.</FieldError>
      </Field>
      <button type="submit">Save</button>
    </Form>,
  )
  await user.click(screen.getByRole('button', { name: 'Save' }))
  expect(await screen.findByText('Choose a day.')).toBeTruthy()
  expect(field().getAttribute('aria-invalid')).toBe('true')
  expect(document.activeElement).toBe(field())
  expect(await axe(document.body, { rules: { region: { enabled: false } } })).toHaveNoViolations()

  await user.click(field())
  await popup()
  await user.click(day(/18 December/))
  await user.click(screen.getByRole('button', { name: 'Save' }))
  expect(onFormSubmit.mock.calls[0]?.[0]).toEqual({ due: '2026-12-18' })
})

test('follows a disabled field, and works without one', () => {
  render(
    <>
      <Field disabled>
        <FieldLabel>Due date</FieldLabel>
        <DatePicker />
      </Field>
      <DatePicker aria-label="Start" placeholder="Choose a day" />
    </>,
  )
  expect((field() as HTMLButtonElement).disabled).toBe(true)
  expect(screen.getByRole('button', { name: 'Start Choose a day' })).toBeTruthy()
})
