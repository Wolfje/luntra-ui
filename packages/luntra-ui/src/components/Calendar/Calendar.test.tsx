import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { screenIs } from '../../../test/screen'
import { firstWeekday } from '../../lib/dates'
import { Calendar, type CalendarProps, type DateRange } from './Calendar'

const zone = process.env.TZ
beforeEach(() => {
  screenIs('large')
  vi.useFakeTimers({ now: new Date(2026, 11, 28, 12), toFake: ['Date'] })
})
afterEach(() => {
  vi.useRealTimers()
  process.env.TZ = zone
  document.documentElement.lang = ''
})

const British = (props: CalendarProps) => <Calendar locale="en-GB" {...props} />
const day = (name: RegExp) => screen.getByRole('button', { name })
const chosen = () =>
  screen.getAllByRole('gridcell', { selected: true }).map((cell) => cell.getAttribute('data-day'))

test('picks a day as text', async () => {
  const user = userEvent.setup()
  const onValueChange = vi.fn()
  const { container } = render(
    <British aria-label="Due date" defaultValue="2026-12-17" onValueChange={onValueChange} />,
  )
  expect(screen.getByRole('grid', { name: 'December 2026' })).toBeTruthy()
  expect(chosen()).toEqual(['2026-12-17'])

  await user.click(day(/18 December/))
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith('2026-12-18')
  expect(chosen()).toEqual(['2026-12-18'])
  expect(await axe(container)).toHaveNoViolations()
})

test.each(['Pacific/Kiritimati', 'Pacific/Pago_Pago', 'America/Sao_Paulo', 'UTC'])(
  'a day stays the same day in %s',
  async (timeZone) => {
    process.env.TZ = timeZone
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    // São Paulo skipped midnight on 4 November 2018.
    render(<British defaultValue="2018-11-04" onValueChange={onValueChange} />)
    expect(chosen()).toEqual(['2018-11-04'])
    await user.click(day(/ 5 November/))
    await user.click(day(/ 4 November/))
    expect(onValueChange.mock.calls).toEqual([['2018-11-05'], ['2018-11-04']])
  },
)

test('picks a range, the other way around too', async () => {
  const user = userEvent.setup()
  const onValueChange = vi.fn()
  const { container } = render(
    <British
      mode="range"
      defaultValue={{ from: '2026-12-08', to: '2026-12-10' }}
      onValueChange={onValueChange}
    />,
  )
  expect(chosen()).toEqual(['2026-12-08', '2026-12-09', '2026-12-10'])
  await user.click(day(/22 December/))
  expect(onValueChange).not.toHaveBeenCalled()
  await user.click(day(/15 December/))
  await user.click(day(/17 December/))
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith({ from: '2026-12-15', to: '2026-12-17' })
  expect(chosen()).toEqual(['2026-12-15', '2026-12-16', '2026-12-17'])
  expect(await axe(container)).toHaveNoViolations()
})

test('shows two months, and one on a small screen', () => {
  const { unmount } = render(<British numberOfMonths={2} />)
  expect(screen.getAllByRole('grid').map((grid) => grid.getAttribute('aria-label'))).toEqual([
    'December 2026',
    'January 2027',
  ])
  unmount()
  screenIs('small')
  render(<British numberOfMonths={2} />)
  expect(screen.getAllByRole('grid')).toHaveLength(1)
})

test('days can be switched off', async () => {
  const user = userEvent.setup()
  const onValueChange = vi.fn()
  render(
    <British
      min="2026-12-08"
      max="2026-12-30"
      isDayDisabled={(day) => day === '2026-12-25'}
      onValueChange={onValueChange}
    />,
  )
  for (const name of [/ 7 December/, /31 December/, /25 December/]) {
    expect((day(name) as HTMLButtonElement).disabled).toBe(true)
  }
  expect(day(/Previous month/).getAttribute('aria-disabled')).toBe('true')
  await user.click(day(/ 8 December/))
  expect(onValueChange).toHaveBeenCalledOnce()
})

test('the keyboard moves through the days and to other months', async () => {
  const user = userEvent.setup()
  const onValueChange = vi.fn()
  render(<British defaultValue="2026-12-17" onValueChange={onValueChange} autoFocus />)
  const focused = () => document.activeElement?.getAttribute('aria-label')
  expect(focused()).toBe('Thursday, 17 December 2026')
  await user.keyboard('{ArrowDown}{ArrowRight}')
  expect(focused()).toBe('Friday, 25 December 2026')
  await user.keyboard('{Home}')
  expect(focused()).toBe('Monday, 21 December 2026')
  await user.keyboard('{PageDown}{Enter}')
  expect(onValueChange).toHaveBeenCalledWith('2027-01-21')
  expect(screen.getByRole('grid', { name: 'January 2027' })).toBeTruthy()
})

test.each([
  ['en-US', 'Sunday'],
  ['nl', 'maandag'],
  ['ar-EG', 'السبت'],
])('the week in %s starts on %s', (lang, first) => {
  document.documentElement.lang = lang
  render(<Calendar />)
  expect(screen.getAllByRole('columnheader', { hidden: true })[0]?.getAttribute('aria-label')).toBe(
    first,
  )
})

test('knows the first day of the week where the browser does not', () => {
  const Locale = Intl.Locale.prototype as { getWeekInfo?: unknown }
  const original = Locale.getWeekInfo
  Locale.getWeekInfo = undefined
  expect(['en', 'en-GB', 'pt-BR', 'ar-EG', 'nl'].map(firstWeekday)).toEqual([0, 1, 0, 6, 1])
  Locale.getWeekInfo = original
})

const Presets = () => {
  const [value, setValue] = useState<DateRange | null>(null)
  return (
    <>
      <button type="button" onClick={() => setValue({ from: '2027-03-01', to: '2027-03-07' })}>
        In March
      </button>
      <British mode="range" value={value} onValueChange={setValue} />
    </>
  )
}

test('goes to a value that comes from outside', async () => {
  const user = userEvent.setup()
  render(<Presets />)
  await user.click(screen.getByRole('button', { name: 'In March' }))
  expect(within(screen.getByRole('grid', { name: 'March 2027' })).getAllByRole('row')).toBeTruthy()
  expect(chosen()).toHaveLength(7)
})
