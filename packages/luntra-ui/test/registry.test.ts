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

test('a component is copied under the name and folder shadcn users expect', () => {
  const [file] = read('button').files
  expect(file.path).toMatch(/\/ui\/button\.tsx$/)
  expect(file.content).toContain('export const Button = (')
  expect(file.content).toContain("from '@/registry/luntra/lib/cn'")
  expect(file.content).not.toMatch(/from '\./)
})

test('a component brings the theme, helpers and libraries it needs', () => {
  const button = read('button')
  expect(button.registryDependencies).toEqual([
    'https://example.com/r/theme.json',
    'https://example.com/r/cn.json',
    'https://example.com/r/spinner.json',
  ])
  expect(button.dependencies.map((name: string) => name.replace(/(?<=.)@.*/, ''))).toEqual([
    '@base-ui/react',
    'class-variance-authority',
  ])
})

test('the theme has the light and dark values', () => {
  const { light, dark, theme } = read('theme').cssVars
  expect(light.brand).toBe('#2257cb')
  expect(dark.brand).toBe('#133787')
  expect(theme['color-brand']).toBe('var(--brand)')
  expect(theme['radius-control']).toBe('0.5rem')
})
