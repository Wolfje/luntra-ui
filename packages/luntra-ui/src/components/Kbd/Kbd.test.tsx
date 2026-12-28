import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { Kbd, KbdGroup } from './Kbd'

test('reads a symbol by its name, and shows the symbol', async () => {
  const { container } = render(<Kbd>⌘</Kbd>)
  expect(screen.getByText('⌘').getAttribute('aria-hidden')).toBe('true')
  expect(screen.getByText('Command')).toBeDefined()
  expect(await axe(container)).toHaveNoViolations()
})

test('reads the keys of a combination as separate words', async () => {
  const { container } = render(
    <button type="button">
      Save{' '}
      <KbdGroup>
        <Kbd variant="inverse">Ctrl</Kbd>
        <Kbd variant="inverse">⇧</Kbd>
        <Kbd variant="inverse">S</Kbd>
      </KbdGroup>
    </button>,
  )
  expect(screen.getByRole('button', { name: 'Save Ctrl Shift S' })).toBeDefined()
  expect(await axe(container)).toHaveNoViolations()
})
