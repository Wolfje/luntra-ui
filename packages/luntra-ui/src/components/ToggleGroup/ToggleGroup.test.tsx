import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { ToggleGroup, ToggleGroupItem, type ToggleGroupProps } from './ToggleGroup'

const Style = (props: ToggleGroupProps) => (
  <>
    <ToggleGroup aria-label="Text style" defaultValue={['bold']} {...props}>
      <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
      <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      <ToggleGroupItem value="code">Code</ToggleGroupItem>
    </ToggleGroup>
    <button type="button">After</button>
  </>
)

const pressed = () =>
  screen.queryAllByRole('button', { pressed: true }).map((toggle) => toggle.textContent)

test('one at most, and pressing it again turns it off', async () => {
  const user = userEvent.setup()
  const { container } = render(<Style />)
  expect(pressed()).toEqual(['Bold'])
  await user.click(screen.getByRole('button', { name: 'Italic' }))
  expect(pressed()).toEqual(['Italic'])
  await user.click(screen.getByRole('button', { name: 'Italic' }))
  expect(pressed()).toEqual([])
  expect(await axe(container)).toHaveNoViolations()
})

test('any number with multiple', async () => {
  const user = userEvent.setup()
  render(<Style multiple />)
  await user.click(screen.getByRole('button', { name: 'Code' }))
  expect(pressed()).toEqual(['Bold', 'Code'])
})

test('is one stop for Tab, and arrow keys move inside it', async () => {
  const user = userEvent.setup()
  render(<Style />)
  await user.tab()
  expect(document.activeElement?.textContent).toBe('Bold')
  await user.keyboard('{ArrowRight}')
  await waitFor(() => expect(document.activeElement?.textContent).toBe('Italic'))
  await user.tab()
  expect(document.activeElement?.textContent).toBe('After')
})

test('a vertical group moves with Up and Down', async () => {
  const user = userEvent.setup()
  render(<Style orientation="vertical" variant="outline" />)
  await user.tab()
  await user.keyboard('{ArrowDown}')
  await waitFor(() => expect(document.activeElement?.textContent).toBe('Italic'))
  expect(screen.getByRole('group').className).toContain('flex-col')
})

test('passes its look on, and joins toggles with an outline', () => {
  const { rerender } = render(<Style variant="outline" size="sm" />)
  const group = screen.getByRole('group', { name: 'Text style' })
  expect(group.className).toContain('*:rounded-none')
  const bold = screen.getByRole('button', { name: 'Bold' })
  expect(bold.className).toContain('border-line-strong')
  expect(bold.className).toContain('h-8')

  rerender(<Style variant="outline" joined={false} />)
  expect(group.className).toContain('gap-0.5')
  rerender(<Style />)
  expect(group.className).toContain('gap-0.5')
})
