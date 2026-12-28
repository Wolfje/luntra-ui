import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { Meter, MeterLabel, type MeterProps, MeterValue } from './Meter'

const Storage = (props: MeterProps) => (
  <Meter locale="en" {...props}>
    <MeterLabel>Storage</MeterLabel>
    <MeterValue />
  </Meter>
)

test.each(['default', 'success', 'warning', 'destructive'] as const)(
  'shows and says how full it is as %s',
  async (variant) => {
    const { container } = render(
      <Storage value={12.8} max={20} valueText="12.8 of 20 GB" variant={variant} />,
    )
    const meter = screen.getByRole('meter', { name: 'Storage' })
    expect(meter.getAttribute('aria-valuenow')).toBe('12.8')
    expect(meter.getAttribute('aria-valuetext')).toBe('12.8 of 20 GB')
    expect(screen.getByText('12.8 of 20 GB')).toBeTruthy()
    expect(await axe(container)).toHaveNoViolations()
  },
)

test('is a percentage unless you say more', () => {
  render(<Storage value={16} max={20} />)
  expect(screen.getByRole('meter').getAttribute('aria-valuetext')).toBe('80%')
  expect(screen.getByText('80%')).toBeTruthy()
})

test('the value can be made up of anything', () => {
  render(
    <Meter value={3} max={4} aria-label="Strength">
      <MeterValue>{(_, value) => `${value}/4`}</MeterValue>
    </Meter>,
  )
  expect(screen.getByText('3/4')).toBeTruthy()
})
