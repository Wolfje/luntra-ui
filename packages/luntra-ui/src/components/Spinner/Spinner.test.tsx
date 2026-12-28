import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { Spinner } from './Spinner'

test('says that something is loading', async () => {
  const { container, rerender } = render(<Spinner />)
  expect(screen.getByRole('status').textContent).toBe('Loading')

  rerender(<Spinner label="Loading projects" size="lg" />)
  expect(screen.getByRole('status').textContent).toBe('Loading projects')
  expect(await axe(container)).toHaveNoViolations()
})

test('is silent when the text around it already says so', async () => {
  const { container } = render(
    <p>
      <Spinner size="sm" aria-hidden /> Saving
    </p>,
  )
  expect(screen.queryByRole('status')).toBeNull()
  expect(container.textContent).toBe(' Saving')
  expect(await axe(container)).toHaveNoViolations()
})

test('stops turning when someone prefers less motion', () => {
  render(<Spinner />)
  expect(screen.getByRole('status').className).toContain('motion-reduce:animate-pulse')
})
