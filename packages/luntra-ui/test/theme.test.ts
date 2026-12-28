import { globSync, readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { cn } from '../src/lib/cn'

const css = readFileSync('src/theme.css', 'utf8')

/** Reads the custom properties declared directly in a block, such as `.dark`. */
function declarations(selector: string) {
  const start = css.indexOf(`\n${selector} {`)
  if (start < 0) throw new Error(`theme.css has no ${selector} block`)
  const block = css.slice(start, css.indexOf('\n}', start))
  return new Map(
    [...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1] ?? '', m[2] ?? '']),
  )
}

const light = declarations(':root')
const dark = declarations('.dark')

/** WCAG 2 contrast ratio between two hex colours. */
function contrast(a: string, b: string) {
  const luminance = (hex: string) => {
    if (!/^#[\da-f]{6}$/i.test(hex)) throw new Error(`Expected a six-digit hex colour, got ${hex}`)
    const [r, g, b] = [1, 3, 5].map((i) => {
      const channel = Number.parseInt(hex.slice(i, i + 2), 16) / 255
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    }) as [number, number, number]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const [x, y] = [luminance(a), luminance(b)]
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

test('the contrast formula matches WCAG', () => {
  expect(contrast('#000000', '#ffffff')).toBeCloseTo(21)
  expect(contrast('#777777', '#ffffff')).toBeCloseTo(4.48, 2)
})

// From the design. Text needs 4.5:1, and borders, controls and chart colours need 3:1.
const text = [
  ['ink', 'canvas'],
  ['ink', 'surface'],
  ['ink', 'sidebar'],
  ['ink-muted', 'canvas'],
  ['ink-muted', 'sunken'],
  ['ink-muted', 'overlay'],
  ['ink-inverse', 'ink'],
  ['on-brand', 'brand'],
  ['on-primary', 'primary'],
  ['on-primary', 'primary-hover'],
  ['on-primary', 'danger-fill'],
  ['on-primary', 'danger-fill-hover'],
  ['primary-ink', 'canvas'],
  ['primary-ink', 'primary-subtle'],
  ['success', 'success-subtle'],
  ['warning', 'warning-subtle'],
  ['danger', 'danger-subtle'],
  ['danger', 'surface'],
  ['sidebar-ink', 'sidebar'],
  ['sidebar-ink', 'sidebar-hover'],
  ['sidebar-on-active', 'sidebar-active'],
]
const graphics = [
  ['line-strong', 'canvas'],
  ['line-strong', 'surface'],
  ['primary-edge', 'surface'],
  ['primary-edge', 'sidebar'],
  ['focus', 'canvas'],
  ['focus', 'overlay'],
  ['focus', 'sidebar'],
  ['chart-1', 'surface'],
  ['chart-2', 'surface'],
  ['chart-3', 'surface'],
  ['chart-4', 'surface'],
  ['chart-5', 'surface'],
]
const pairs = [
  ...text.map(([front, back]) => ({ front, back, minimum: 4.5 })),
  ...graphics.map(([front, back]) => ({ front, back, minimum: 3 })),
]

for (const [mode, roles] of Object.entries({ light, dark })) {
  test.each(pairs)(`$front on $back reaches $minimum:1 in ${mode}`, ({ front, back, minimum }) => {
    const ratio = contrast(roles.get(front ?? '') ?? '', roles.get(back ?? '') ?? '')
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
