import { globSync, readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { cn } from '../src/lib/cn'
import { contrast, pairs } from './contrast'

const css = readFileSync('src/theme.css', 'utf8')

/** Reads the custom properties declared directly in a block, such as `.dark`. */
const declarations = (selector: string) => {
  const start = css.indexOf(`\n${selector} {`)
  if (start < 0) throw new Error(`theme.css has no ${selector} block`)
  const block = css.slice(start, css.indexOf('\n}', start))
  return new Map(
    [...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1] ?? '', m[2] ?? '']),
  )
}

const light = declarations(':root')
const dark = declarations('.dark')

test('the contrast formula matches WCAG', () => {
  expect(contrast('#000000', '#ffffff')).toBeCloseTo(21)
  expect(contrast('#777777', '#ffffff')).toBeCloseTo(4.48, 2)
})

for (const [mode, roles] of Object.entries({ light, dark })) {
  test.each(pairs)(`$front on $back reaches $minimum:1 in ${mode}`, ({ front, back, minimum }) => {
    const ratio = contrast(roles.get(front) ?? '', roles.get(back) ?? '')
    expect(ratio).toBeGreaterThanOrEqual(minimum)
  })
}

test('every role has a light and a dark value and a utility', () => {
  const utilities = [...declarations('@theme inline').values()].join(' ')

  expect([...dark.keys()]).toEqual([...light.keys()])
  for (const role of light.keys()) expect(utilities).toContain(`var(--${role})`)
})

// cn has to know the theme's own names, or it drops them or keeps two that clash.
const mergeable = [
  { prefix: '--text-', utility: 'text', builtIn: 'text-base' },
  { prefix: '--radius-', utility: 'rounded', builtIn: 'rounded-full' },
  { prefix: '--ease-', utility: 'ease', builtIn: 'ease-in' },
  { prefix: '--animate-', utility: 'animate', builtIn: 'animate-spin' },
  { prefix: '--spacing-', utility: 'w', builtIn: 'w-4' },
  { prefix: '--blur-', utility: 'backdrop-blur', builtIn: 'backdrop-blur-sm' },
  { prefix: '--shadow-', utility: 'shadow', builtIn: 'shadow-lg' },
  { prefix: '--inset-shadow-', utility: 'inset-shadow', builtIn: 'inset-shadow-sm' },
].flatMap(({ prefix, utility, builtIn }) =>
  [...css.matchAll(new RegExp(`^  ${prefix}([a-z]+):`, 'gm'))].map((match) => ({
    name: `${utility}-${match[1]}`,
    builtIn,
  })),
)

test.each(mergeable)('cn understands $name', ({ name, builtIn }) => {
  expect(cn(builtIn, name)).toBe(name)
  expect(cn(name, builtIn)).toBe(builtIn)
  expect(cn(name, 'text-ink')).toBe(`${name} text-ink`)
})

test('components use roles, never a numbered scale colour', () => {
  for (const file of globSync('src/components/**/*.tsx')) {
    expect(readFileSync(file, 'utf8'), file).not.toMatch(/-(luntra|moon)-\d/)
  }
})
