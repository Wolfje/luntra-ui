import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { screenIs } from '../../../test/screen'
import { Diff } from './Diff'

beforeEach(() => screenIs('large'))

const lines = Array.from({ length: 20 }, (_, index) => `line ${index + 1}`)
const before = lines.join('\n')
const after = lines.with(9, 'line ten').join('\n')
const example = <Diff title="notes.txt" before={before} after={after} />

test('shows the two sides next to each other, and how much changed', () => {
  render(example)
  const table = screen.getByRole('table', { name: 'notes.txt' })
  const row = within(table).getByText('ten').closest('tr') as HTMLElement
  expect(
    within(row)
      .getAllByRole('cell')
      .map((cell) => cell.textContent),
  ).toEqual(['10', '−Removed: line 10', '10', '+Added: line ten'])
  expect(screen.getByText('1 line added, 1 removed')).toBeTruthy()
})

test('switches to one column, with what was removed first', async () => {
  const user = userEvent.setup()
  const onViewChange = vi.fn()
  render(<Diff title="notes.txt" before={before} after={after} onViewChange={onViewChange} />)

  await user.click(screen.getByRole('radio', { name: 'Inline' }))
  expect(onViewChange).toHaveBeenCalledWith('inline')
  const row = screen.getByText('ten').closest('tr')
  expect(row?.textContent).toBe('10+Added: line ten')
  expect(row?.previousElementSibling?.textContent).toBe('10−Removed: line 10')
})

test('follows the view you control', async () => {
  const user = userEvent.setup()
  render(<Diff title="notes.txt" before={before} after={after} view="inline" />)
  await user.click(screen.getByRole('radio', { name: 'Side by side' }))
  expect(screen.getByRole('radio', { name: 'Inline' }).getAttribute('aria-checked')).toBe('true')
})

test('is always inline on a small screen', () => {
  screenIs('small')
  render(example)
  expect(screen.getByRole('region').getAttribute('data-view')).toBe('inline')
})

test('opens the lines that are the same, and moves the focus to them', async () => {
  const user = userEvent.setup()
  const { rerender } = render(example)
  expect(screen.queryAllByText('line 1')).toHaveLength(0)

  await user.click(screen.getByRole('button', { name: 'Show 6 unchanged lines' }))
  expect(screen.getAllByText('line 1')).toHaveLength(2)
  expect(document.activeElement?.textContent).toBe('1line 11line 1')

  const radio = screen.getByRole('radio', { name: 'Side by side' })
  radio.focus()
  rerender(<Diff title="notes.txt" before={before} after={after} className="mt-4" />)
  expect(document.activeElement).toBe(radio)

  rerender(<Diff title="notes.txt" before={before} after={`${after}\nline 21`} />)
  expect(screen.queryAllByText('line 1')).toHaveLength(0)
})

test('compares data, and says when nothing changed', () => {
  const { rerender } = render(<Diff title="Plan" before={{ a: 1, b: 2 }} after={{ b: 2, a: 1 }} />)
  expect(screen.getByText('No differences')).toBeTruthy()
  expect(screen.queryByRole('table')).toBeNull()

  rerender(<Diff title="Plan" before={{ seats: 10 }} after={{ seats: 25 }} />)
  expect(screen.getByText('25').tagName).toBe('INS')
  expect(screen.getByText('10').tagName).toBe('DEL')
})

test('selects one side at a time', async () => {
  const user = userEvent.setup()
  render(example)
  await user.pointer({ keys: '[MouseLeft]', target: screen.getByText('ten') })
  expect(screen.getByText('10', { selector: 'del' }).closest('td')?.className).toContain(
    'select-none',
  )
  expect(screen.getByText('ten').closest('td')?.className).not.toContain('select-none')
})

test('uses your words, and can go without the choice of view', () => {
  render(
    <Diff
      title="Notes"
      before="a"
      after="b"
      showViews={false}
      labels={{ before: 'Version 3', after: 'Version 4' }}
    />,
  )
  expect(screen.getByRole('columnheader', { name: 'Version 3' })).toBeTruthy()
  expect(screen.queryByRole('radiogroup')).toBeNull()
})

test('has no accessibility violations', async () => {
  const { container, rerender } = render(example)
  expect(await axe(container)).toHaveNoViolations()
  rerender(<Diff title="notes.txt" before={before} after={after} view="inline" />)
  expect(await axe(container)).toHaveNoViolations()
})
