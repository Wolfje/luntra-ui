import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from '../../test/axe'
import { LightAndDark } from './LightAndDark'

test('the arrow keys move the edge, and the app itself is only a picture', async () => {
  const { container } = render(<LightAndDark />)
  const edge = screen.getByRole('slider', { name: 'How much of the app is light' })
  expect(edge.getAttribute('aria-valuetext')).toBe('50% light')

  edge.focus()
  await userEvent.keyboard('{ArrowRight}{ArrowRight}{ArrowLeft}')
  expect(edge.getAttribute('aria-valuetext')).toBe('55% light')

  expect(screen.queryByRole('button')).toBeNull()
  expect(await axe(container)).toHaveNoViolations()
})
