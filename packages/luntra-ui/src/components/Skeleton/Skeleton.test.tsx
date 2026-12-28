import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { Skeleton } from './Skeleton'

test('screen readers skip it and hear that content is loading', async () => {
  const { container } = render(
    <div aria-busy="true">
      <p role="status">Loading people</p>
      <Skeleton className="size-10 rounded-full" data-testid="photo" />
    </div>,
  )
  const photo = screen.getByTestId('photo')
  expect(photo.getAttribute('aria-hidden')).toBe('true')
  expect(photo.classList.contains('rounded-full')).toBe(true)
  expect(photo.classList.contains('rounded-tag')).toBe(false)
  expect(photo.classList.contains('motion-reduce:animate-none')).toBe(true)
  expect(await axe(container)).toHaveNoViolations()
})
