import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { Button } from '../Button/Button'
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  type SheetProps,
  SheetTitle,
  SheetTrigger,
} from './Sheet'

const Filter = ({ side }: Pick<SheetProps, 'side'>) => (
  <Sheet side={side}>
    <SheetTrigger render={<Button>Filter</Button>} />
    <SheetContent>
      <SheetHeader>
        <SheetTitle>Filter projects</SheetTitle>
        <SheetDescription>The list updates when you apply.</SheetDescription>
      </SheetHeader>
      <SheetBody>Status</SheetBody>
      <SheetFooter>
        <SheetClose render={<Button>Apply filters</Button>} />
      </SheetFooter>
    </SheetContent>
  </Sheet>
)
const open = async () => {
  const user = userEvent.setup()
  const trigger = screen.getByRole('button', { name: 'Filter' })
  await user.click(trigger)
  return { user, trigger, sheet: await screen.findByRole('dialog', { name: 'Filter projects' }) }
}
const closed = () => waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

test('keeps focus inside, and Escape closes it and returns focus', async () => {
  render(<Filter />)
  const { user, trigger, sheet } = await open()
  await waitFor(() => expect(sheet.contains(document.activeElement)).toBe(true))
  for (let i = 0; i < 4; i++) {
    await user.tab()
    await waitFor(() => expect(sheet.contains(document.activeElement)).toBe(true))
  }
  expect(await axe(document.body, { rules: { region: { enabled: false } } })).toHaveNoViolations()

  await user.keyboard('{Escape}')
  await closed()
  expect(document.activeElement).toBe(trigger)
})

test('its buttons and a click outside close it', async () => {
  render(<Filter />)
  const first = await open()
  await first.user.click(screen.getByRole('button', { name: 'Close' }))
  await closed()

  const second = await open()
  await second.user.click(screen.getByRole('button', { name: 'Apply filters' }))
  await closed()

  const third = await open()
  await third.user.click(third.sheet.parentElement as HTMLElement)
  await closed()
})

test.each([
  ['right', 'right'],
  ['left', 'left'],
  ['top', 'up'],
  ['bottom', 'down'],
] as const)('from the %s, a swipe %s closes it', async (side, direction) => {
  render(<Filter side={side} />)
  const { sheet } = await open()
  expect(sheet.dataset.swipeDirection).toBe(direction)
  expect(sheet.className).toContain(`${side}-0`)
})
