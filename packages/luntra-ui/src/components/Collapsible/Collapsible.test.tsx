import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './Collapsible'

const parts = (
  <>
    <CollapsibleTrigger>Advanced settings</CollapsibleTrigger>
    <CollapsibleContent>Web address</CollapsibleContent>
  </>
)
const trigger = () => screen.getByRole('button', { name: 'Advanced settings' })

test('opens and closes by keyboard, and says which it is', async () => {
  const user = userEvent.setup()
  const { container } = render(<Collapsible>{parts}</Collapsible>)
  expect(trigger().getAttribute('aria-expanded')).toBe('false')
  expect(screen.queryByText('Web address')).toBeNull()
  expect(await axe(container)).toHaveNoViolations()

  await user.tab()
  await user.keyboard('{Enter}')
  expect(trigger().getAttribute('aria-expanded')).toBe('true')
  expect(screen.getByText('Web address')).toBeDefined()
  expect(await axe(container)).toHaveNoViolations()

  await user.keyboard(' ')
  await waitFor(() => expect(screen.queryByText('Web address')).toBeNull())
})

test('can start open, and an app can control it', async () => {
  const user = userEvent.setup()
  const onOpenChange = vi.fn()
  const { unmount } = render(<Collapsible defaultOpen>{parts}</Collapsible>)
  expect(screen.getByText('Web address')).toBeDefined()
  unmount()

  render(
    <Collapsible open={false} onOpenChange={onOpenChange}>
      {parts}
    </Collapsible>,
  )
  await user.click(trigger())
  expect(onOpenChange.mock.calls[0]?.[0]).toBe(true)
  expect(screen.queryByText('Web address')).toBeNull()
})

test('does not open while disabled', async () => {
  const user = userEvent.setup()
  render(<Collapsible disabled>{parts}</Collapsible>)
  await user.click(trigger())
  expect(screen.queryByText('Web address')).toBeNull()
})
