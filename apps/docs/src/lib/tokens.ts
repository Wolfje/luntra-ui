import css from '@wolfje/luntra-ui/theme.css?raw'

export interface Token {
  name: string
  value: string
}

/** The custom properties declared directly in one block of the theme. */
function declarations(selector: string): Token[] {
  const start = css.indexOf(`\n${selector} {`)
  if (start < 0) throw new Error(`theme.css has no ${selector} block`)
  const block = css.slice(start, css.indexOf('\n}', start))
  return [...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name = '', value = '']) => ({
    name,
    value,
  }))
}

const scales = declarations('@theme')
const light = declarations(':root')
const dark = new Map(declarations('.dark').map(({ name, value }) => [name, value]))

/** The scale tokens whose name starts with `prefix`, with the prefix taken off. */
const scale = (prefix: string) =>
  scales
    .filter(({ name }) => name.startsWith(prefix) && !name.slice(prefix.length).includes('--'))
    .map(({ name, value }) => ({ name: name.slice(prefix.length), value }))

/** A detail of one text size, such as its line height. */
const textDetail = (name: string, detail: string) =>
  scales.find((token) => token.name === `text-${name}--${detail}`)?.value ?? 'normal'

export const tokens = {
  roles: light
    .filter(({ name }) => !name.startsWith('elevation-'))
    .map(({ name, value }) => ({ name, light: value, dark: dark.get(name) ?? value })),
  shadows: light
    .filter(({ name }) => name.startsWith('elevation-'))
    .map(({ name }) => name.replace('elevation-', '')),
  colours: scale('color-'),
  text: scale('text-').map(({ name, value }) => ({
    name,
    value,
    lineHeight: textDetail(name, 'line-height'),
    weight: textDetail(name, 'font-weight'),
    letterSpacing: textDetail(name, 'letter-spacing'),
  })),
  fonts: scale('font-'),
  radius: scale('radius-'),
  sizes: [
    ...scale('spacing-'),
    ...scales.filter(({ name }) => name.startsWith('ease-')),
    ...scale('blur-').map(({ name, value }) => ({ name: `backdrop-blur-${name}`, value })),
  ],
}
