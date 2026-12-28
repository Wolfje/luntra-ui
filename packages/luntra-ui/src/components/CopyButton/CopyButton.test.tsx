import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { CopyButton } from './CopyButton'

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

test('copies the text by keyboard and says so', async () => {
  const user = userEvent.setup()
  const { container } = render(<CopyButton value="ak-sample" aria-label="Copy key" />)
  expect(await axe(container)).toHaveNoViolations()

  screen.getByRole('button', { name: 'Copy key' }).focus()
  await user.keyboard('{Enter}')

  expect(await navigator.clipboard.readText()).toBe('ak-sample')
  expect(screen.getByRole('status').textContent).toBe('Copied')
  expect(await axe(container)).toHaveNoViolations()
})

test('shows the tick for two seconds, counted from the last press', async () => {
  vi.useFakeTimers()
  vi.stubGlobal('navigator', { clipboard: { writeText: async () => {} } })
  render(<CopyButton value="link">Copy link</CopyButton>)
  const press = (name: string) =>
    act(async () => fireEvent.click(screen.getByRole('button', { name })))
  const wait = (time: number) => act(() => vi.advanceTimersByTimeAsync(time))

  await press('Copy link')
  expect(screen.getByRole('button', { name: 'Copied' })).toBeDefined()
  await wait(1500)
  await press('Copied')
  await wait(1500)
  expect(screen.getByRole('button', { name: 'Copied' })).toBeDefined()
  await wait(600)
  expect(screen.getByRole('button', { name: 'Copy link' })).toBeDefined()
  expect(screen.getByRole('status').textContent).toBe('')
})

test('says when the browser does not allow it', async () => {
  const user = userEvent.setup()
  vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('blocked'))
  render(<CopyButton value="link">Copy link</CopyButton>)

  await user.click(screen.getByRole('button', { name: 'Copy link' }))

  expect(screen.getByRole('status').textContent).toContain('Could not copy')
  expect(screen.getByRole('button', { name: 'Copy link' })).toBeDefined()
})

test('finds the text when it is pressed, and an app can stop it', async () => {
  const user = userEvent.setup()
  const value = vi.fn(() => 'late')
  const { rerender } = render(<CopyButton value={value} aria-label="Copy" />)
  expect(value).not.toHaveBeenCalled()
  await user.click(screen.getByRole('button'))
  expect(await navigator.clipboard.readText()).toBe('late')

  rerender(<CopyButton value={value} aria-label="Copy" onClick={(e) => e.preventDefault()} />)
  await user.click(screen.getByRole('button'))
  expect(value).toHaveBeenCalledTimes(1)
})
