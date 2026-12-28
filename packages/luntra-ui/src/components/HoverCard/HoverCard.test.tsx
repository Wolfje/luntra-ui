import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { HoverCard, HoverCardContent, type HoverCardProps, HoverCardTrigger } from './HoverCard'

const Ada = ({ href, ...props }: HoverCardProps & { href?: string }) => (
  <>
    <HoverCard {...props}>
      <HoverCardTrigger delay={50} closeDelay={50} href={href}>
        Ada Moss
      </HoverCardTrigger>
      <HoverCardContent aria-label="About Ada Moss">
        <button type="button">Message</button>
        <button type="button">Profile</button>
      </HoverCardContent>
    </HoverCard>
    <button type="button">After</button>
  </>
)

const card = () => screen.queryByRole('group', { name: 'About Ada Moss' })
const tap = (element: HTMLElement) => {
  fireEvent.pointerDown(element, { pointerType: 'touch' })
  fireEvent.click(element)
}

test('opens after a delay on hover, and stays while the pointer moves into it', async () => {
  const user = userEvent.setup()
  render(<Ada />)
  const trigger = screen.getByRole('button', { name: 'Ada Moss' })
  expect(trigger.getAttribute('aria-expanded')).toBe('false')
  await user.hover(trigger)
  expect(card()).toBeNull()
  await waitFor(() => expect(card()).toBeTruthy())
  expect(trigger.getAttribute('aria-expanded')).toBe('true')
  expect(await axe(document.body, { rules: { region: { enabled: false } } })).toHaveNoViolations()

  await user.hover(screen.getByRole('button', { name: 'Message' }))
  await new Promise((done) => setTimeout(done, 150))
  expect(card()).toBeTruthy()

  await user.hover(screen.getByRole('button', { name: 'After' }))
  await waitFor(() => expect(card()).toBeNull())
})

test('the keyboard opens it, goes through it and goes on after it', async () => {
  const user = userEvent.setup()
  render(<Ada />)
  const trigger = screen.getByRole('button', { name: 'Ada Moss' })
  await user.tab()
  expect(document.activeElement).toBe(trigger)
  await waitFor(() => expect(card()).toBeTruthy())

  await user.tab()
  expect(document.activeElement?.textContent).toBe('Message')
  await user.tab({ shift: true })
  expect(document.activeElement).toBe(trigger)

  await user.tab()
  await user.tab()
  expect(document.activeElement?.textContent).toBe('Profile')
  await user.tab()
  expect(document.activeElement?.textContent).toBe('After')
  await waitFor(() => expect(card()).toBeNull())
})

test('Escape closes it and goes back to the trigger', async () => {
  const user = userEvent.setup()
  render(<Ada />)
  await user.tab()
  await waitFor(() => expect(card()).toBeTruthy())
  await user.tab()
  await user.keyboard('{Escape}')
  await waitFor(() => expect(card()).toBeNull())
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Ada Moss' }))
  await new Promise((done) => setTimeout(done, 150))
  expect(card()).toBeNull()
})

test('a tap opens and closes it', async () => {
  const onOpenChange = vi.fn()
  render(<Ada onOpenChange={onOpenChange} />)
  const trigger = screen.getByRole('button', { name: 'Ada Moss' })
  tap(trigger)
  await waitFor(() => expect(card()).toBeTruthy())
  tap(trigger)
  await waitFor(() => expect(card()).toBeNull())
  expect(onOpenChange.mock.calls.map(([open]) => open)).toEqual([true, false])
})

test('a tap on a link follows the link', () => {
  render(<Ada href="#ada" />)
  tap(screen.getByRole('link', { name: 'Ada Moss' }))
  expect(card()).toBeNull()
})

test('the app can decide when it is open', async () => {
  const { rerender } = render(<Ada open={false} />)
  tap(screen.getByRole('button', { name: 'Ada Moss' }))
  expect(card()).toBeNull()
  rerender(<Ada open />)
  await waitFor(() => expect(card()).toBeTruthy())
})
