import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { tokens } from './tokens'

test('the Tokens page has every token of the theme', () => {
  const css = readFileSync('../../packages/luntra-ui/src/theme.css', 'utf8')
  const own = css.slice(0, css.indexOf('@theme inline'))
  const names = new Set(
    [...own.matchAll(/^ {2}--([a-z\d-]+?)(?:--[a-z-]+)?:/gm)].map((m) =>
      m[1]?.replace('spacing-', ''),
    ),
  )

  const shown = [
    ...tokens.roles.map(({ name }) => name),
    ...tokens.shadows.map((name) => `elevation-${name}`),
    ...tokens.colours.map(({ name }) => `color-${name}`),
    ...tokens.text.map(({ name }) => `text-${name}`),
    ...tokens.fonts.map(({ name }) => `font-${name}`),
    ...tokens.radius.map(({ name }) => `radius-${name}`),
    ...tokens.sizes.map(({ name }) => name.replace('backdrop-', '')),
  ]
  expect(new Set(shown)).toEqual(names)
})
