import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  type AccordionProps,
  AccordionTrigger,
} from './Accordion'

const Questions = (props: AccordionProps) => (
  <Accordion defaultValue={['see']} {...props}>
    <AccordionItem value="see">
      <AccordionTrigger>Who can see this project?</AccordionTrigger>
      <AccordionContent>Only people you invite.</AccordionContent>
    </AccordionItem>
    <AccordionItem value="restore">
      <AccordionTrigger level={2}>Can I restore a deleted file?</AccordionTrigger>
      <AccordionContent>Yes, for 30 days.</AccordionContent>
    </AccordionItem>
  </Accordion>
)

const open = () =>
  screen
    .getAllByRole('button')
    .filter((button) => button.getAttribute('aria-expanded') === 'true')
    .map((button) => button.textContent)

test('one part is open at a time', async () => {
  const user = userEvent.setup()
  const { container } = render(<Questions />)
  expect(open()).toEqual(['Who can see this project?'])
  expect(await axe(container)).toHaveNoViolations()

  await user.tab()
  await user.tab()
  await user.keyboard('{Enter}')
  expect(open()).toEqual(['Can I restore a deleted file?'])
  await user.keyboard(' ')
  expect(open()).toEqual([])
})

test('several can be open with `multiple`', async () => {
  const user = userEvent.setup()
  render(<Questions multiple />)
  await user.click(screen.getByRole('button', { name: 'Can I restore a deleted file?' }))
  expect(open()).toHaveLength(2)
})

test("the browser's search finds closed text and opens its part", () => {
  render(<Questions />)
  const panel = screen.getByText('Yes, for 30 days.').closest('[hidden]')
  expect(panel?.getAttribute('hidden')).toBe('until-found')

  act(() => panel?.dispatchEvent(new Event('beforematch', { bubbles: true })))
  expect(open()).toEqual(['Can I restore a deleted file?'])
})

test('headings take the level that fits the page', () => {
  render(<Questions />)
  expect(screen.getByRole('heading', { level: 3 }).textContent).toBe('Who can see this project?')
  expect(screen.getByRole('heading', { level: 2 })).toBeTruthy()
})
