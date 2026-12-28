import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { StatTile } from './StatTile'

const change = (text: RegExp) => screen.getByText(text).closest('span:not(.sr-only)') as Element

test('shows the number, its change and the period', () => {
  const { container } = render(
    <StatTile label="Visitors" value={14250} change={0.019} period="since November" />,
  )
  expect(screen.getByText('14,250')).toBeTruthy()
  expect(container.textContent).toContain('Up 1.9% since November')
})

test('is good news when it goes the way you say', () => {
  render(
    <>
      <StatTile label="Visitors" value={1} change={0.1} />
      <StatTile label="Errors" value={1} change={0.2} goodWhen="down" />
      <StatTile label="Costs" value={1} change={-0.3} goodWhen="down" />
      <StatTile label="Teams" value={1} change={0} />
    </>,
  )
  expect(change(/10%/).className).toContain('text-success')
  expect(change(/20%/).className).toContain('text-danger')
  expect(change(/30%/).className).toContain('text-success')
  expect(change(/30%/).textContent).toBe('Down 30%')

  expect(screen.getByText('No change').parentElement?.className).not.toMatch(/success|danger/)
})

test('writes the number and the change your way', () => {
  const { container } = render(
    <StatTile
      label="Share on mobile"
      value="51.9%"
      change={2.6}
      formatChange={(change) => `${change} points`}
      labels={{ up: 'Omhoog' }}
    />,
  )
  expect(container.textContent).toContain('51.9%')
  expect(container.textContent).toContain('Omhoog 2.6 points')
})

test('draws the trend, also when nothing changed', () => {
  const { container, rerender } = render(<StatTile label="Visitors" value={3} trend={[1, 2, 3]} />)
  expect(container.querySelector('polyline')?.getAttribute('points')).toBe(
    '5.0,26.0 36.0,16.0 67.0,6.0',
  )
  rerender(<StatTile label="Visitors" value={3} trend={[3, 3]} />)
  expect(container.querySelector('polyline')?.getAttribute('points')).toBe('5.0,16.0 67.0,16.0')
  rerender(<StatTile label="Visitors" value={3} trend={[3]} />)
  expect(container.querySelector('polyline')).toBeNull()
})

test('has no accessibility violations', async () => {
  const { container } = render(
    <StatTile
      label="Visitors"
      value={14250}
      change={0.019}
      period="since November"
      trend={[1, 2]}
    />,
  )
  expect(await axe(container)).toHaveNoViolations()
})
