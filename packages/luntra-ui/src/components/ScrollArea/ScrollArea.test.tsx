import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { ScrollArea } from './ScrollArea'

test('is a named region', async () => {
  const { container } = render(
    <ScrollArea aria-label="Activity" className="h-56">
      <p>Ada published version 12</p>
    </ScrollArea>,
  )
  const region = screen.getByRole('region', { name: 'Activity' })
  expect(region.className).toContain('overflow-x-hidden!')
  expect(container.firstElementChild?.className).toContain('h-56')
  expect(await axe(container)).toHaveNoViolations()
})

test('scrolls sideways or both ways, and can fade', () => {
  const { rerender } = render(
    <ScrollArea aria-label="Tags" orientation="horizontal" fade>
      Tags
    </ScrollArea>,
  )
  const region = screen.getByRole('region', { name: 'Tags' })
  expect(region.className).toContain('overflow-y-hidden!')
  expect(region.className).toContain('mask-image')
  rerender(
    <ScrollArea aria-label="Tags" orientation="both">
      Tags
    </ScrollArea>,
  )
  expect(region.className).not.toContain('overflow-y-hidden!')
  expect(region.className).not.toContain('mask-image')
})
