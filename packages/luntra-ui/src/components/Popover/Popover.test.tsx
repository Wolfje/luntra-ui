import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { Button } from '../Button/Button'
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from './Popover'

const Display = () => (
  <>
    <Popover>
      <PopoverTrigger render={<Button>Display</Button>} />
      <PopoverContent side="right" align="start">
        <PopoverTitle>Display</PopoverTitle>
        <PopoverDescription>Only you see these changes.</PopoverDescription>
        <PopoverClose render={<Button>Done</Button>} />
      </PopoverContent>
    </Popover>
    <p>Outside</p>
  </>
)

test('moves focus into it and back to its button', async () => {
  const user = userEvent.setup()
  render(<Display />)
  const trigger = screen.getByRole('button', { name: 'Display' })
  trigger.focus()
  await user.keyboard('{Enter}')

  const popover = await screen.findByRole('dialog', { name: 'Display' })
  await waitFor(() => expect(popover.contains(document.activeElement)).toBe(true))
  const describedBy = popover.getAttribute('aria-describedby') ?? ''
  expect(document.getElementById(describedBy)?.textContent).toBe('Only you see these changes.')
  expect(await axe(document.body, { rules: { region: { enabled: false } } })).toHaveNoViolations()

  await user.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  expect(document.activeElement).toBe(trigger)
})

test('a click outside, or on its own close button, closes it', async () => {
  const user = userEvent.setup()
  render(<Display />)
  const trigger = screen.getByRole('button', { name: 'Display' })
  await user.click(trigger)
  await screen.findByRole('dialog')
  await user.click(screen.getByText('Outside'))
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

  await user.click(trigger)
  await user.click(await screen.findByRole('button', { name: 'Done' }))
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
})

test('takes the side and alignment', async () => {
  const user = userEvent.setup()
  render(<Display />)
  await user.click(screen.getByRole('button', { name: 'Display' }))
  const popover = await screen.findByRole('dialog')
  expect(popover.dataset.align).toBe('start')
  expect(popover.dataset.side).toBe('right')
})
