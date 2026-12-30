// @vitest-environment node
import { existsSync, readdirSync } from 'node:fs'
import { expect, test } from 'vitest'
import { manualSteps, registryFolder } from './remark-install'

const fileNames = (name: string) => manualSteps(name).files.map(({ path }) => path.split('/').pop())

test('a component on its own needs nothing besides Setup', () => {
  const { components, libraries } = manualSteps('table')
  expect(components).toEqual([])
  expect(libraries).toEqual([])
  expect(fileNames('table')).toEqual(['table.tsx'])
})

test('DataTable shows its own files and the helper it imports, and links to the rest', () => {
  const { components, libraries } = manualSteps('data-table')
  expect(fileNames('data-table')).toEqual([
    'data-table.tsx',
    'data-table-columns.ts',
    'data-table-filters.tsx',
    'use-small-screen.ts',
  ])
  expect(libraries).toEqual(['@tanstack/react-table'])
  const names = components.map(({ name }) => name)
  expect(names).toContain('table')
  expect(names).not.toContain('data-table')
  expect(names).not.toContain('use-small-screen')
})

test('every component comes after the ones it needs, and has a page to link to', () => {
  const items = readdirSync(registryFolder)
    .map((file) => file.replace('.json', ''))
    .filter((name) => existsSync(`content/docs/components/${name}.mdx`))
  expect(items.length).toBeGreaterThan(50)
  for (const item of items) {
    const names = manualSteps(item).components.map(({ name }) => name)
    for (const [index, name] of names.entries()) {
      expect(items).toContain(name)
      for (const needed of manualSteps(name).components)
        expect(names.slice(0, index)).toContain(needed.name)
    }
  }
})
