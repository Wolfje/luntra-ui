import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { Progress, ProgressLabel, type ProgressProps, ProgressValue } from './Progress'

const Upload = (props: ProgressProps) => (
  <Progress locale="en" {...props}>
    <ProgressLabel>Uploading 14 files</ProgressLabel>
    <ProgressValue />
  </Progress>
)
const bar = () => screen.getByRole('progressbar', { name: 'Uploading 14 files' })

test('shows and says how far it is', async () => {
  const { container } = render(<Upload value={64} />)
  expect(bar().getAttribute('aria-valuenow')).toBe('64')
  expect(screen.getByText('64%')).toBeTruthy()
  expect(await axe(container)).toHaveNoViolations()
})

test('can say the value in words', () => {
  render(<Upload value={9} max={14} valueText="9 of 14 files" />)
  expect(bar().getAttribute('aria-valuetext')).toBe('9 of 14 files')
  expect(screen.getByText('9 of 14 files')).toBeTruthy()
})

test('has a state for when the end is not known', async () => {
  const { container } = render(<Upload value={null} />)
  expect(bar().hasAttribute('aria-valuenow')).toBe(false)
  expect(bar().hasAttribute('data-indeterminate')).toBe(true)
  expect(await axe(container)).toHaveNoViolations()
})
