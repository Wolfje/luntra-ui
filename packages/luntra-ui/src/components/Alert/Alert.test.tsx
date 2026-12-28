import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { Alert, AlertDescription, AlertTitle } from './Alert'

test('each variant has its own icon', async () => {
  const variants = ['info', 'success', 'warning', 'destructive'] as const
  const { container } = render(
    variants.map((variant) => (
      <Alert key={variant} variant={variant}>
        <AlertTitle>Title of {variant}</AlertTitle>
        <AlertDescription>More about it.</AlertDescription>
      </Alert>
    )),
  )
  const icons = [...container.querySelectorAll('svg')].map((icon) => icon.innerHTML)
  expect(new Set(icons).size).toBe(4)
  expect(await axe(container)).toHaveNoViolations()
})

test('is blue by default, and quiet for screen readers', () => {
  const { container } = render(<Alert>A new version is ready.</Alert>)
  expect(container.firstElementChild?.className).toContain('bg-primary-subtle')
  expect(container.firstElementChild?.hasAttribute('role')).toBe(false)
})

test('can be announced when it appears', async () => {
  const { container } = render(
    <Alert role="alert" variant="destructive">
      <AlertTitle>Upload failed.</AlertTitle>
      <AlertDescription>The file is too large.</AlertDescription>
    </Alert>,
  )
  // With a space between them, so that they aren't read as one word.
  expect(screen.getByRole('alert').textContent).toBe('Upload failed. The file is too large.')
  expect(await axe(container)).toHaveNoViolations()
})
