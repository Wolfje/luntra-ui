import type { ReactNode } from 'react'
import { tokens } from '@/lib/tokens'
import { TokenTable } from './Table'

function Swatch({ color }: { color: string }) {
  return (
    <span
      aria-hidden="true"
      className="inline-block size-5 shrink-0 rounded-tag border border-line-strong"
      style={{ backgroundColor: color }}
    />
  )
}

const Value = ({ children }: { children: ReactNode }) => (
  <code className="font-mono text-[0.9em]">{children}</code>
)

function ColourValue({ value }: { value: string }) {
  return (
    <span className="flex items-center gap-2">
      <Swatch color={value} />
      <Value>{value}</Value>
    </span>
  )
}

const groups = {
  roles: () => (
    <TokenTable
      rows={tokens.roles.map(({ name, light, dark }) => ({
        key: name,
        cells: {
          Role: <Value>{name}</Value>,
          Light: <ColourValue value={light} />,
          Dark: <ColourValue value={dark} />,
        },
      }))}
    />
  ),
  colours: () => (
    <TokenTable
      rows={tokens.colours.map(({ name, value }) => ({
        key: name,
        cells: { Step: <Value>{name}</Value>, Value: <ColourValue value={value} /> },
      }))}
    />
  ),
  text: () => (
    <TokenTable
      rows={tokens.text.map(({ name, value, lineHeight, weight, letterSpacing }) => ({
        key: name,
        cells: {
          Class: (
            <span style={{ fontSize: value, lineHeight, fontWeight: weight, letterSpacing }}>
              text-{name}
            </span>
          ),
          Size: value,
          'Line height': lineHeight,
          Weight: weight,
          'Letter spacing': letterSpacing,
        },
      }))}
    />
  ),
  fonts: () => (
    <TokenTable
      rows={tokens.fonts.map(({ name, value }) => ({
        key: name,
        cells: { Class: <span style={{ fontFamily: value }}>font-{name}</span>, Fonts: value },
      }))}
    />
  ),
  radius: () => (
    <TokenTable
      rows={tokens.radius.map(({ name, value }) => ({
        key: name,
        cells: {
          Class: <Value>rounded-{name}</Value>,
          Value: value,
          Preview: (
            <span
              aria-hidden="true"
              className="block h-10 w-16 border border-line-strong bg-sunken"
              style={{ borderRadius: value }}
            />
          ),
        },
      }))}
    />
  ),
  shadows: () => (
    <TokenTable
      rows={tokens.shadows.map((name) => ({
        key: name,
        cells: {
          Class: <Value>shadow-{name}</Value>,
          Preview: (
            <span
              aria-hidden="true"
              className="my-2 block h-10 w-16 rounded-control bg-overlay"
              style={{ boxShadow: `var(--elevation-${name})` }}
            />
          ),
        },
      }))}
    />
  ),
  sizes: () => (
    <TokenTable
      rows={tokens.sizes.map(({ name, value }) => ({
        key: name,
        cells: { Name: <Value>{name}</Value>, Value: value },
      }))}
    />
  ),
}

/** One group of tokens, read from the library's own theme. */
export function Tokens({ group }: { group: keyof typeof groups }) {
  return groups[group]()
}
