import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { Button } from '../Button/Button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './Tooltip'

const Tools = ({ delay }: { delay?: number }) => (
  <TooltipProvider delay={delay}>
    {['Search', 'Settings'].map((name) => (
      <Tooltip key={name}>
        <TooltipTrigger render={<Button size="icon" aria-label={name} />} />
        <TooltipContent>{name} tip</TooltipContent>
      </Tooltip>
    ))}
  </TooltipProvider>
)

test('opens on keyboard focus, and Escape closes it', async () => {
  const user = userEvent.setup()
  const { container } = render(<Tools />)

  await user.tab()
  expect(await screen.findByText('Search tip')).toBeDefined()
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Search' }))
  expect(await axe(container)).toHaveNoViolations()

  await user.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByText('Search tip')).toBeNull())
})

test('opens after a wait, and the one beside it at once', async () => {
  const user = userEvent.setup()
  render(<Tools delay={150} />)

  await user.hover(screen.getByRole('button', { name: 'Search' }))
  expect(screen.queryByText('Search tip')).toBeNull()
  expect(await screen.findByText('Search tip')).toBeDefined()

  await user.hover(screen.getByRole('button', { name: 'Settings' }))
  const start = performance.now()
  expect(await screen.findByText('Settings tip', {}, { interval: 5 })).toBeDefined()
  expect(performance.now() - start).toBeLessThan(140)
})

test('does not open on touch', async () => {
  render(<Tools delay={0} />)
  const button = screen.getByRole('button', { name: 'Search' })
  fireEvent.pointerEnter(button, { pointerType: 'touch' })
  fireEvent.pointerDown(button, { pointerType: 'touch' })
  fireEvent.mouseEnter(button)
  fireEvent.mouseMove(button)
  fireEvent.click(button)
  await new Promise((resolve) => setTimeout(resolve, 50))
  expect(screen.queryByText('Search tip')).toBeNull()
})
