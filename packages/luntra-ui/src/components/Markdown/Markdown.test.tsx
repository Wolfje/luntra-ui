import { render, screen, within } from '@testing-library/react'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { Markdown } from '../../markdown'

const brief = `# Checkout

A **shorter** flow, in _under a minute_, not the ~~old~~ one.

## Changes

1. Cards
2. Basket

> One button.

| Stage | Owner |
| --- | --- |
| Design | Ada |

- [x] Agree the steps
- [ ] Write the errors

\`\`\`
luntra flags list
\`\`\`

Read the [guide](https://example.com/guide) or run \`luntra\`.`

test('shows headings, lists, tables, quotes and code', () => {
  render(<Markdown>{brief}</Markdown>)
  expect(screen.getByRole('heading', { level: 1, name: 'Checkout' })).toBeTruthy()
  expect(screen.getByRole('heading', { level: 2, name: 'Changes' })).toBeTruthy()
  expect(screen.getByText('shorter').tagName).toBe('STRONG')
  expect(screen.getByText('under a minute').tagName).toBe('EM')
  expect(screen.getByText('old').tagName).toBe('DEL')
  const [numbered] = screen.getAllByRole('list')
  expect(numbered?.tagName).toBe('OL')
  expect(screen.getByRole('blockquote').textContent).toContain('One button.')
  const table = screen.getByRole('table')
  expect(within(table).getByRole('columnheader', { name: 'Owner' })).toBeTruthy()
  expect(within(table).getByRole('cell', { name: 'Ada' })).toBeTruthy()
  expect(screen.getByText('luntra flags list').parentElement?.tagName).toBe('PRE')
  expect(screen.getByRole('link', { name: 'guide' }).getAttribute('href')).toBe(
    'https://example.com/guide',
  )
})

test('says which tasks are done', () => {
  render(<Markdown labels={{ toDo: 'Te doen' }}>{brief}</Markdown>)
  const done = screen.getByRole('img', { name: 'Done' })
  expect(done.closest('li')?.textContent).toContain('Agree the steps')
  expect(screen.getByRole('img', { name: 'Te doen' }).closest('li')?.textContent).toContain(
    'Write the errors',
  )
})

test('shows HTML as text, and takes the danger out of links', () => {
  const { container } = render(
    <Markdown>
      {
        '<img src="x" onerror="alert(1)">\n\n<script>alert(2)</script>\n\n[press](javascript:alert(3))'
      }
    </Markdown>,
  )
  expect(container.querySelector('img, script')).toBeNull()
  expect(container.textContent).toContain('<script>alert(2)</script>')
  expect(screen.getByText('press').getAttribute('href')).toBe('')
})

test('fits its headings to the page', () => {
  render(<Markdown level={3}>{'# One\n\n## Two\n\n##### Five'}</Markdown>)
  expect(screen.getByRole('heading', { level: 3, name: 'One' }).className).toContain('text-title')
  expect(screen.getByRole('heading', { level: 4, name: 'Two' })).toBeTruthy()
  // There is no level after six.
  expect(screen.getByRole('heading', { level: 6, name: 'Five' })).toBeTruthy()
})

test('takes your own components', () => {
  render(
    <Markdown components={{ a: ({ children }) => <button type="button">{children}</button> }}>
      [guide](/guide)
    </Markdown>,
  )
  expect(screen.getByRole('button', { name: 'guide' })).toBeTruthy()
})

test('has no accessibility violations', async () => {
  const { container } = render(<Markdown>{brief}</Markdown>)
  expect(await axe(container)).toHaveNoViolations()
})
