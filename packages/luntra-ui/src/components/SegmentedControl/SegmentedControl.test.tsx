import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { SegmentedControl, SegmentedControlItem } from './SegmentedControl'

test('one option is always chosen, and arrow keys move between them', async () => {
  const user = userEvent.setup()
  const onValueChange = vi.fn()
  const { container } = render(
    <SegmentedControl
      aria-label="Range"
      defaultValue="week"
      onValueChange={(value) => onValueChange(value)}
    >
      <SegmentedControlItem value="day">Day</SegmentedControlItem>
      <SegmentedControlItem value="week">Week</SegmentedControlItem>
      <SegmentedControlItem value="month" className="font-semibold">
        Month
      </SegmentedControlItem>
    </SegmentedControl>,
  )
  const chosen = () => screen.getByRole('radio', { checked: true }).textContent
  expect(screen.getByRole('radiogroup', { name: 'Range' })).toBeTruthy()
  expect(chosen()).toBe('Week')
  expect(await axe(container)).toHaveNoViolations()

  await user.click(screen.getByRole('radio', { name: 'Week' }))
  expect(chosen()).toBe('Week')
  expect(onValueChange).not.toHaveBeenCalled()

  await user.keyboard('{ArrowRight}')
  await waitFor(() => expect(chosen()).toBe('Month'))
  await user.keyboard('{ArrowRight}')
  await waitFor(() => expect(chosen()).toBe('Day'))
  await user.click(screen.getByRole('radio', { name: 'Month' }))
  expect(chosen()).toBe('Month')
  expect(onValueChange.mock.calls).toEqual([['month'], ['day'], ['month']])
})
