import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { tokens } from './tokens'

const page = readFileSync('content/docs/tokens.mdx', 'utf8')

/** The names that the Tokens page gives to one of its parts, such as `Role`. */
const shown = (part: string) =>
  [...page.matchAll(new RegExp(`<${part} name="([\\w-]+)">\\S`, 'g'))].map((match) => match[1])

test.each([
  ['Role', tokens.roles.map(({ name }) => name)],
  ['TextStyle', tokens.text.map(({ name }) => name)],
  ['Font', tokens.fonts.map(({ name }) => name)],
  ['Radius', tokens.radius.map(({ name }) => name)],
  ['Shadow', tokens.shadows],
  ['Size', tokens.sizes.map(({ name }) => name)],
])('the Tokens page says once what every %s is for', (part, names) => {
  expect(shown(part).sort()).toEqual([...names].sort())
})

test('the Tokens page shows every scale', () => {
  const scales = [...page.matchAll(/<Scale name="(\w+)"/g)].map((match) => match[1])
  const names = new Set(tokens.colours.map(({ name }) => name.replace(/-\d+$/, '')))
  expect(new Set(scales)).toEqual(names)
})

test('no token of the theme is left out', () => {
  const css = readFileSync('../../packages/luntra-ui/src/theme.css', 'utf8')
  const own = css.slice(0, css.indexOf('@theme inline'))
  const names = new Set(
    [...own.matchAll(/^ {2}--([a-z\d-]+?)(?:--[a-z-]+)?:/gm)].map((match) =>
      match[1]?.replace('spacing-', ''),
    ),
  )
  const read = [
    ...tokens.roles.map(({ name }) => name),
    ...tokens.shadows.map((name) => `elevation-${name}`),
    ...tokens.colours.map(({ name }) => `color-${name}`),
    ...tokens.text.map(({ name }) => `text-${name}`),
    ...tokens.fonts.map(({ name }) => `font-${name}`),
    ...tokens.radius.map(({ name }) => `radius-${name}`),
    ...tokens.sizes.map(({ name }) => name.replace('backdrop-', '')),
  ]
  expect(new Set(read)).toEqual(names)
})
