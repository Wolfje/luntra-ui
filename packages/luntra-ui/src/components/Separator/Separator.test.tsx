import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { Separator } from './Separator'

test('divides content, horizontally or vertically', async () => {
  const { container, rerender } = render(<Separator />)
  expect(screen.getByRole('separator').dataset.orientation).toBe('horizontal')
  expect(await axe(container)).toHaveNoViolations()

  rerender(<Separator orientation="vertical" />)
  expect(screen.getByRole('separator').getAttribute('aria-orientation')).toBe('vertical')
  expect(await axe(container)).toHaveNoViolations()
})

test('can be left out for screen readers', () => {
  render(<Separator aria-hidden />)
  expect(screen.queryByRole('separator')).toBeNull()
})
