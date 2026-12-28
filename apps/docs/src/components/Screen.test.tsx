import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { axe } from '../../test/axe'
import { CodeBlock } from './CodeBlock'
import { Screen } from './Screen'

test('shows the screen in a frame, with a link to it and its code', async () => {
  const { container } = render(
    <Screen name="dashboard" title="The dashboard">
      <CodeBlock>the code</CodeBlock>
    </Screen>,
  )
  const link = screen.getByRole('link', { name: 'Open the dashboard on its own' })
  expect(link.getAttribute('href')).toMatch(/examples\/dashboard$/)
  expect(screen.getByTitle('The dashboard').getAttribute('src')).toBe(link.getAttribute('href'))
  expect(screen.getByRole('tab', { name: 'Code' })).toBeDefined()
  // axe looks inside frames, and jsdom doesn't load this one.
  expect(await axe(container, { iframes: false })).toHaveNoViolations()
})
