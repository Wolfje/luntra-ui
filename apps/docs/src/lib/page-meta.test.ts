import { expect, test } from 'vitest'
import { pageMeta } from './page-meta'

const contentOf = (meta: ReturnType<typeof pageMeta>, key: string) =>
  meta.find((tag) => tag.property === key || tag.name === key)?.content

test('a link preview has the page name, its description and whole addresses', () => {
  const meta = pageMeta({ title: 'Button', description: 'Starts an action.', path: '/docs/button' })
  expect(meta[0]).toEqual({ title: 'Button | Luntra UI' })
  expect(contentOf(meta, 'og:title')).toBe('Button')
  expect(contentOf(meta, 'og:description')).toBe('Starts an action.')
  expect(contentOf(meta, 'og:url')).toBe('https://wolfje.github.io/docs/button')
  expect(contentOf(meta, 'og:image')).toBe('https://wolfje.github.io/preview.png')
  expect(contentOf(meta, 'twitter:card')).toBe('summary_large_image')
})

test('the home page does not say its name twice', () => {
  const [title] = pageMeta({ title: 'Luntra UI', description: 'Components.', path: '/' })
  expect(title).toEqual({ title: 'Luntra UI' })
})
