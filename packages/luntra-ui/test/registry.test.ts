// @vitest-environment node
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterAll, beforeAll, expect, test } from 'vitest'
import { buildRegistry } from '../scripts/build-registry.mjs'

const outDir = mkdtempSync(join(tmpdir(), 'luntra-registry-test-'))
const read = (name: string) => JSON.parse(readFileSync(join(outDir, `${name}.json`), 'utf8'))

beforeAll(() => buildRegistry({ outDir, baseUrl: 'https://example.com/r' }), 30_000)
afterAll(() => rmSync(outDir, { recursive: true }))

/** The libraries of an item, without their versions. */
const libraries = ({ dependencies }: { dependencies: string[] }) =>
  dependencies.map((name) => name.replace(/(?<=.)@.*/, ''))

test('a component is copied under the name and folder shadcn users expect', () => {
  const [file] = read('button').files
  expect(file.path).toMatch(/\/ui\/button\.tsx$/)
  expect(file.content).toContain('export const Button = (')
  expect(file.content).toContain("from '@/registry/luntra/lib/cn'")
  expect(file.content).not.toMatch(/from '\./)
})

test('a component brings the components and libraries it needs, but not what Setup has', () => {
  const button = read('button')
  expect(button.registryDependencies).toEqual(['https://example.com/r/spinner.json'])
  expect(libraries(button)).toEqual(['@base-ui/react'])
  expect(button.docs).toContain('https://example.com/r/setup.json')
})

test('Setup brings cn, its libraries, the fonts and the page colours', () => {
  const setup = read('setup')
  // shadcn replaces the colours an app already has only for this type.
  expect(setup.type).toBe('registry:theme')
  expect(setup.files.map(({ path }: { path: string }) => path)).toEqual([
    'registry/luntra/lib/cn.ts',
  ])
  expect(libraries(setup).sort()).toEqual([
    '@fontsource-variable/instrument-sans',
    '@fontsource-variable/jetbrains-mono',
    'class-variance-authority',
    'clsx',
    'tailwind-merge',
  ])
  expect(setup.css).toMatchObject({
    '@import "@fontsource-variable/instrument-sans"': {},
    '@layer base': { body: { '@apply bg-canvas text-ink': {} } },
  })
})

test('Setup has the light and dark values', () => {
  const { light, dark, theme } = read('setup').cssVars
  expect(light.brand).toBe('#2257cb')
  expect(dark.brand).toBe('#133787')
  expect(theme['color-brand']).toBe('var(--brand)')
  expect(theme['radius-control']).toBe('0.5rem')
})
