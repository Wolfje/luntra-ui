import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from './Avatar'

// jsdom loads no pictures, so the tests decide what happens to the one that is asked for.
let photo: HTMLImageElement
beforeEach(() => {
  vi.stubGlobal(
    'Image',
    class extends window.Image {
      constructor() {
        super()
        photo = this
      }
    },
  )
})
afterEach(() => vi.unstubAllGlobals())

test('shows initials and says the whole name', async () => {
  const { container } = render(<Avatar name="Ada van der Moss" />)
  expect(screen.getByRole('img', { name: 'Ada van der Moss' }).textContent).toBe('AM')
  expect(await axe(container)).toHaveNoViolations()
})

test.each([
  ['Luntra', 'L'],
  ['élan  vital ', 'ÉV'],
  ['', ''],
])('makes initials of "%s"', (name, expected) => {
  const { container } = render(<Avatar name={name} />)
  expect(container.textContent).toBe(expected)
})

test('shows the photo once it has loaded', async () => {
  const { container } = render(<Avatar name="Ada Moss" src="/ada.jpg" />)
  expect(container.textContent).toBe('AM')

  act(() => photo.onload?.(new Event('load')))
  expect(container.querySelector('img')?.getAttribute('src')).toBe('/ada.jpg')
  expect(container.textContent).toBe('')
  expect(screen.getByRole('img', { name: 'Ada Moss' })).toBeTruthy()
  expect(await axe(container)).toHaveNoViolations()
})

test('keeps the initials when the photo fails', () => {
  const { container } = render(<Avatar name="Ada Moss" src="/gone.jpg" />)
  act(() => photo.onerror?.(new Event('error')))
  expect(container.querySelector('img')).toBeNull()
  expect(container.textContent).toBe('AM')
})

test('can hold something else', () => {
  render(
    <Avatar name="Everyone">
      <AvatarFallback>*</AvatarFallback>
    </Avatar>,
  )
  expect(screen.getByRole('img', { name: 'Everyone' }).textContent).toBe('*')
})

test('a group says how many more there are', async () => {
  const { container } = render(
    <AvatarGroup aria-label="Members">
      <Avatar name="Jonas Kerr" />
      <Avatar name="Rosa Tan" />
      <AvatarGroupCount count={4} />
    </AvatarGroup>,
  )
  expect(screen.getByRole('group', { name: 'Members' })).toBeTruthy()
  expect(screen.getByText('+4').getAttribute('aria-hidden')).toBe('true')
  expect(screen.getByText('4 more')).toBeTruthy()
  expect(await axe(container)).toHaveNoViolations()
})
