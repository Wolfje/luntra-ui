import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from '../../test/axe'
import { CodeBlock } from './CodeBlock'
import { Example } from './Example'

const example = (
  <Example name="input-basic">
    <input aria-label="Team name" />
    <CodeBlock>the code</CodeBlock>
  </Example>
)

test('shows the preview first', async () => {
  const { container } = render(example)

  expect(screen.getByRole('tab', { name: 'Preview', selected: true })).toBeDefined()
  expect(screen.getByRole('textbox', { name: 'Team name' })).toBeDefined()
  expect(screen.queryByText('the code')).toBeNull()
  expect(await axe(container)).toHaveNoViolations()
})

test('switches to the code by keyboard, and back to the preview as it was left', async () => {
  const user = userEvent.setup()
  const { container } = render(example)
  await user.type(screen.getByRole('textbox', { name: 'Team name' }), 'Growth')

  await user.click(screen.getByRole('tab', { name: 'Preview' }))
  await user.keyboard('{ArrowRight}')
  expect(screen.getByRole('tab', { name: 'Code', selected: true })).toBeDefined()
  expect(screen.getByText('the code')).toBeDefined()
  expect(screen.queryByRole('textbox')).toBeNull()
  expect(await axe(container)).toHaveNoViolations()

  await user.keyboard('{ArrowLeft}')
  expect(screen.getByRole<HTMLInputElement>('textbox', { name: 'Team name' }).value).toBe('Growth')
})
