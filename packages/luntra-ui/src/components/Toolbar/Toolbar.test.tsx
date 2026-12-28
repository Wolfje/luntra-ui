import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { Button } from '../Button/Button'
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarItem,
  type ToolbarProps,
  ToolbarSeparator,
} from './Toolbar'

const onShare = vi.fn()
const onRedo = vi.fn()

const Bar = (props: ToolbarProps) => (
  <>
    <Toolbar aria-label="Text" {...props}>
      <ToolbarGroup aria-label="Style">
        <ToolbarButton aria-pressed>Bold</ToolbarButton>
        <ToolbarButton disabled onClick={onRedo}>
          Redo
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarInput aria-label="Size" defaultValue="16" />
      <ToolbarItem render={<Button size="sm" onClick={onShare} />}>Share</ToolbarItem>
    </Toolbar>
    <button type="button">After</button>
  </>
)
const focused = () =>
  document.activeElement?.getAttribute('aria-label') ?? document.activeElement?.textContent

test('is one stop for Tab, and arrow keys move inside it', async () => {
  const user = userEvent.setup()
  const { container } = render(<Bar />)
  expect(screen.getByRole('toolbar', { name: 'Text' })).toBeDefined()
  expect(screen.getByRole('group', { name: 'Style' })).toBeDefined()
  expect(await axe(container)).toHaveNoViolations()

  await user.tab()
  expect(focused()).toBe('Bold')
  await user.keyboard('{ArrowRight}')
  expect(focused()).toBe('Redo')
  await user.keyboard('{Enter}')
  expect(onRedo).not.toHaveBeenCalled()
  await user.keyboard('{ArrowRight}')
  expect(focused()).toBe('Size')
  // The cursor first moves through the text.
  await user.keyboard('{End}{ArrowRight}')
  expect(focused()).toBe('Share')
  await user.keyboard('{Enter}')
  expect(onShare).toHaveBeenCalledTimes(1)
  await user.tab()
  expect(focused()).toBe('After')
})

test('goes up and down when it is vertical', async () => {
  const user = userEvent.setup()
  const { container } = render(<Bar orientation="vertical" />)
  await user.tab()
  await user.keyboard('{ArrowDown}')
  expect(focused()).toBe('Redo')
  expect(screen.getByRole('separator').getAttribute('aria-orientation')).toBe('horizontal')
  expect(await axe(container)).toHaveNoViolations()
})

test('a Button keeps its own look in the bar', () => {
  render(<Bar />)
  expect(screen.getByRole('button', { name: 'Share' }).className).toContain('bg-primary')
})
