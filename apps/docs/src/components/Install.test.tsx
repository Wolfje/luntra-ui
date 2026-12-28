import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, test, vi } from 'vitest'
import { axe } from '../../test/axe'
import { CodeBlock } from './CodeBlock'
import { Install } from './Install'

beforeEach(() => localStorage.clear())

const button = (
  <Install
    name="button"
    address="https://example.com/r/button.json"
    dependencies="@base-ui/react clsx"
  >
    <CodeBlock title="components/ui/button.tsx">the source</CodeBlock>
    <CodeBlock>the import line</CodeBlock>
  </Install>
)

test('shows the shadcn command first', async () => {
  const { container } = render(button)

  expect(screen.getByRole('tab', { name: 'Command', selected: true })).toBeDefined()
  expect(
    screen.getByText('pnpm dlx shadcn@latest add https://example.com/r/button.json'),
  ).toBeDefined()
  expect(await axe(container)).toHaveNoViolations()
})

test('remembers the install option and package manager on the next page', async () => {
  const user = userEvent.setup()
  const { unmount } = render(button)
  await user.click(screen.getByRole('tab', { name: 'Manual' }))
  await user.click(screen.getByRole('tab', { name: 'npm' }))
  expect(screen.getByText('npm install @base-ui/react clsx')).toBeDefined()
  expect(screen.getByText('the source')).toBeDefined()
  unmount()

  render(button)
  expect(screen.getByRole('tab', { name: 'Manual', selected: true })).toBeDefined()
  await user.click(screen.getByRole('tab', { name: 'Package' }))

  expect(screen.getByText('npm install @wolfje/luntra-ui')).toBeDefined()
  expect(screen.getByText('the import line')).toBeDefined()
})

test('copies the command by keyboard and announces it', async () => {
  const user = userEvent.setup()
  render(button)

  screen.getByRole('button', { name: 'Copy code' }).focus()
  await user.keyboard('{Enter}')

  expect(await screen.findByText('Copied')).toBe(screen.getByRole('status'))
  expect(await navigator.clipboard.readText()).toBe(
    'pnpm dlx shadcn@latest add https://example.com/r/button.json',
  )
})

test('the options work when the browser blocks storage', async () => {
  const user = userEvent.setup()
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('blocked')
  })
  render(button)
  await user.click(screen.getByRole('tab', { name: 'Package' }))
  expect(screen.getByRole('tab', { name: 'Package', selected: true })).toBeDefined()
})
