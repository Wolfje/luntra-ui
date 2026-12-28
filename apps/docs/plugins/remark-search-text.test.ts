import type { Root } from 'mdast'
import { expect, test } from 'vitest'
import { remarkSearchText } from './remark-search-text'

/** What search finds in one component, written on the given lines. */
const found = (name: string | undefined, text: string, lines: [number, number] = [1, 1]) => {
  const position = {
    start: { line: lines[0], column: 1 },
    end: { line: lines[1], column: 1 },
  }
  const tree: Root = {
    type: 'root',
    children: [
      {
        type: 'mdxJsxFlowElement',
        name: 'Role',
        attributes: name ? [{ type: 'mdxJsxAttribute', name: 'name', value: name }] : [],
        children: text
          ? [{ type: 'paragraph', children: [{ type: 'text', value: text, position }], position }]
          : [],
        position,
      },
    ],
  }
  remarkSearchText()(tree)
  const data = tree.children[0]?.data as { structuredData?: { contents: unknown[] } } | undefined
  return data?.structuredData?.contents
}

test('search finds the name and text of a component, not its code', () => {
  expect(found('ink', 'Headings and body text')).toEqual([
    { content: 'ink: Headings and body text' },
  ])
  expect(found(undefined, 'Icon to label')).toEqual([{ content: 'Icon to label' }])
})

test('search skips a component without text', () => {
  expect(found('luntra', '')).toEqual([])
})

test('search reads the content of a component on several lines by itself', () => {
  expect(found(undefined, 'A note', [1, 3])).toBeUndefined()
})
