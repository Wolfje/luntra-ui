import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { Button, buttonVariants } from './Button'

test('shows an accessible button named by its text', async () => {
  const { container } = render(<Button>Save</Button>)

  expect(screen.getByRole('button', { name: 'Save' })).toBeDefined()
  expect(await axe(container)).toHaveNoViolations()
})

test('ignores presses while loading, but keeps focus and says it is busy', async () => {
  const user = userEvent.setup()
  const onClick = vi.fn()
  const { container, rerender } = render(<Button onClick={onClick}>Save</Button>)
  const button = screen.getByRole('button', { name: 'Save' })
  await user.click(button)
  expect(onClick).toHaveBeenCalledTimes(1)

  rerender(
    <Button loading onClick={onClick}>
      Save
    </Button>,
  )
  await user.click(button)
  await user.keyboard('{Enter}')

  expect(onClick).toHaveBeenCalledTimes(1)
  expect(document.activeElement).toBe(button)
  expect(button.getAttribute('aria-busy')).toBe('true')
  expect(button.getAttribute('aria-disabled')).toBe('true')
  expect(await axe(container)).toHaveNoViolations()
})

test('cannot be pressed or focused while disabled', async () => {
  const user = userEvent.setup()
  const onClick = vi.fn()
  const { container } = render(
    <Button disabled onClick={onClick}>
      Save
    </Button>,
  )
  const button = screen.getByRole('button', { name: 'Save' })

  await user.click(button)
  await user.tab()

  expect(onClick).not.toHaveBeenCalled()
  expect(document.activeElement).not.toBe(button)
  expect(await axe(container)).toHaveNoViolations()
})

test('an icon-only button needs an accessible name', async () => {
  const icon = <svg aria-hidden="true" />
  const { container, rerender } = render(<Button size="icon">{icon}</Button>)
  const { violations } = await axe(container)
  expect(violations.map((violation) => violation.id)).toEqual(['button-name'])

  rerender(
    <Button size="icon" aria-label="Edit">
      {icon}
    </Button>,
  )
  expect(await axe(container)).toHaveNoViolations()
})

test('renders another element through the render prop', () => {
  render(
    <Button nativeButton={false} render={<div />}>
      Save
    </Button>,
  )

  const button = screen.getByRole('button', { name: 'Save' })
  expect(button.tagName).toBe('DIV')
  expect(button.tabIndex).toBe(0)
})

test('a link styled as a button is still a link', async () => {
  const { container } = render(
    <a href="/docs" className={buttonVariants({ variant: 'secondary' })}>
      Docs
    </a>,
  )

  expect(screen.getByRole('link', { name: 'Docs' })).toBeDefined()
  expect(await axe(container)).toHaveNoViolations()
})

test('cannot be focused when both disabled and loading', async () => {
  const user = userEvent.setup()
  render(
    <Button disabled loading>
      Save
    </Button>,
  )

  await user.tab()

  expect(document.activeElement).toBe(document.body)
})

test('a class passed by the app replaces the matching built-in one and leaves the rest', () => {
  render(<Button className="rounded-full text-lg">Save</Button>)

  const classes = screen.getByRole('button', { name: 'Save' }).className.split(' ')
  expect(classes).toEqual(expect.arrayContaining(['rounded-full', 'text-lg', 'text-on-primary']))
  expect(classes).not.toContain('rounded-control')
  expect(classes).not.toContain('text-ui')
})
