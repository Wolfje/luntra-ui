import css from '@wolfje/luntra-ui/theme.css?raw'

export interface Token {
  name: string
  value: string
}

/** The custom properties declared directly in one block of the theme. */
const declarations = (selector: string): Token[] => {
  const start = css.indexOf(`\n${selector} {`)
  if (start < 0) throw new Error(`theme.css has no ${selector} block`)
  const block = css.slice(start, css.indexOf('\n}', start))
  return [...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name = '', value = '']) => ({
    name,
    value,
  }))
}

/** The tokens that are the same in light and dark. */
const shared = declarations('@theme')
const light = declarations(':root')
const dark = new Map(declarations('.dark').map(({ name, value }) => [name, value]))

/** The tokens whose name starts with `prefix`, with the prefix taken off. */
const startingWith = (prefix: string) =>
  shared
    .filter(({ name }) => name.startsWith(prefix) && !name.slice(prefix.length).includes('--'))
    .map(({ name, value }) => ({ name: name.slice(prefix.length), value }))

/** A detail of one text size, such as its line height. */
const textDetail = (name: string, detail: string) =>
  shared.find((token) => token.name === `text-${name}--${detail}`)?.value ?? 'normal'

/** The step of a scale with this colour, such as `luntra-600`. */
export const stepOf = (color: string) => tokens.colours.find(({ value }) => value === color)?.name

export const tokens = {
  roles: light
    .filter(({ name }) => !name.startsWith('elevation-'))
    .map(({ name, value }) => ({ name, light: value, dark: dark.get(name) ?? value })),
  shadows: light
    .filter(({ name }) => name.startsWith('elevation-'))
    .map(({ name }) => name.replace('elevation-', '')),
  colours: startingWith('color-'),
  text: startingWith('text-').map(({ name, value }) => ({
    name,
    value,
    lineHeight: textDetail(name, 'line-height'),
    weight: textDetail(name, 'font-weight'),
    letterSpacing: textDetail(name, 'letter-spacing'),
  })),
  fonts: startingWith('font-'),
  radius: startingWith('radius-'),
  sizes: [
    ...startingWith('spacing-'),
    ...shared.filter(({ name }) => name.startsWith('ease-') || name.startsWith('animate-')),
    ...startingWith('blur-').map(({ name, value }) => ({ name: `backdrop-blur-${name}`, value })),
  ],
}

/** The light values as styles, for a light part in a page that may be dark. */
export const lightTheme: Record<string, string> = {
  colorScheme: 'light',
  ...Object.fromEntries(light.map(({ name, value }) => [`--${name}`, value])),
}
