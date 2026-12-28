import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Pin } from 'lucide-react'
import { expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { Toggle } from './Toggle'

test('turns on and off with the mouse and the keyboard', async () => {
  const user = userEvent.setup()
  const onPressedChange = vi.fn()
  const { container } = render(
    <Toggle aria-label="Pin" onPressedChange={(pressed) => onPressedChange(pressed)}>
      <Pin aria-hidden />
    </Toggle>,
  )
  const pin = screen.getByRole('button', { name: 'Pin', pressed: false })
  expect(await axe(container)).toHaveNoViolations()
  await user.click(pin)
  expect(pin.getAttribute('aria-pressed')).toBe('true')
  expect(await axe(container)).toHaveNoViolations()
  await user.keyboard(' ')
  expect(pin.getAttribute('aria-pressed')).toBe('false')
  expect(onPressedChange.mock.calls).toEqual([[true], [false]])
})

test('has variants and sizes', () => {
  render(
    <>
      <Toggle>Plain</Toggle>
      <Toggle variant="outline" size="sm">
        Small
      </Toggle>
      <Toggle size="lg" className="w-full">
        Large
      </Toggle>
    </>,
  )
  expect(screen.getByRole('button', { name: 'Plain' }).className).toContain('h-10')
  const small = screen.getByRole('button', { name: 'Small' }).className
  expect(small).toContain('h-8')
  expect(small).toContain('border-line-strong')
  const large = screen.getByRole('button', { name: 'Large' }).className
  expect(large).toContain('h-12')
  expect(large).toContain('w-full')
})

test('ignores presses when disabled', async () => {
  const user = userEvent.setup({ pointerEventsCheck: 0 })
  const { container } = render(
    <Toggle disabled defaultPressed>
      Pin
    </Toggle>,
  )
  const pin = screen.getByRole('button', { name: 'Pin' })
  await user.click(pin)
  expect(pin.getAttribute('aria-pressed')).toBe('true')
  expect(await axe(container)).toHaveNoViolations()
})
