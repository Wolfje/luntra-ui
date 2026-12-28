import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@wolfje/luntra-ui'
import { Children, isValidElement, type ReactNode } from 'react'
import { stepOf, tokens } from '@/lib/tokens'
import { contrast, pairs } from '../../../../packages/luntra-ui/test/contrast'

/** A token on the Tokens page. Its text says what the token is for, and its value comes from the theme. */
export interface TokenProps {
  name: string
  children: ReactNode
}

interface GroupProps {
  children: ReactNode
}

/** Leaves out the line breaks between the parts, which a table can't hold. */
const parts = (children: ReactNode) => Children.toArray(children).filter(isValidElement)

const find = <Token extends { name: string }>(list: Token[], name: string) => {
  const token = list.find((item) => item.name === name)
  if (!token) throw new Error(`The theme has no ${name}`)
  return token
}

const pixels = (rem: string) => `${Number.parseFloat(rem) * 16} px`

const Name = ({ children }: { children: ReactNode }) => (
  <code className="font-medium font-mono text-[0.9em] text-ink">{children}</code>
)

/** The brand colour of each mode, large. */
export const BrandColours = () => {
  const brand = find(tokens.roles, 'brand')
  const text = find(tokens.roles, 'on-brand')
  return (
    <div className="mt-6 grid grid-cols-2 overflow-hidden rounded-dialog">
      {(['light', 'dark'] as const).map((mode) => (
        <div
          key={mode}
          className="flex min-h-44 flex-col justify-end p-6 max-md:p-4"
          style={{ backgroundColor: brand[mode], color: text[mode] }}
        >
          <span className="font-semibold text-ui">Brand in {mode} mode</span>
          <span className="font-mono text-caption">{stepOf(brand[mode])}</span>
          <span className="mt-1 text-display max-md:text-heading">{brand[mode]}</span>
        </div>
      ))}
    </div>
  )
}

/** Every step of one scale, from light to dark. */
export const Scale = ({ name }: { name: 'luntra' | 'moon' }) => (
  <ul className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(4.1rem,1fr))] overflow-hidden rounded-card border border-line">
    {tokens.colours
      .filter((step) => step.name.startsWith(`${name}-`))
      .map((step) => (
        <li key={step.name} className="grid text-caption">
          <span aria-hidden="true" className="h-12" style={{ backgroundColor: step.value }} />
          <span className="grid px-1.5 py-1.5">
            <span className="font-semibold">
              <span className="sr-only">{name} </span>
              {step.name.slice(name.length + 1)}
            </span>
            <span className="font-mono text-ink-muted tracking-tighter">{step.value}</span>
          </span>
        </li>
      ))}
  </ul>
)

/** A point that needs more attention than the text around it. */
export const Note = ({ children }: GroupProps) => (
  <div className="mt-8 rounded-card bg-primary-subtle p-6 pt-2 [&>h3]:mt-4 [&>p]:mt-2">
    {children}
  </div>
)

/** The colour roles of one group, with their value in light and dark and what they are for. */
export const Roles = ({ children }: GroupProps) => (
  <Table className="mt-4">
    <TableHeader>
      <TableRow>
        <TableHead className="w-44">Role</TableHead>
        <TableHead className="w-32">Light</TableHead>
        <TableHead className="w-32">Dark</TableHead>
        <TableHead>Use it for</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>{parts(children)}</TableBody>
  </Table>
)

const Colour = ({ mode, value }: { mode: 'Light' | 'Dark'; value: string }) => (
  <span className="flex items-center gap-2.5">
    <span
      aria-hidden="true"
      className="size-6 shrink-0 rounded-tag border border-line-strong"
      style={{ backgroundColor: value }}
    />
    <span className="grid">
      {/* Small screens hide the column headers. */}
      <span aria-hidden="true" className="font-normal text-caption text-ink-muted md:hidden">
        {mode}
      </span>
      <code className="font-mono text-caption">{value}</code>
    </span>
  </span>
)

export const Role = ({ name, children }: TokenProps) => {
  const { light, dark } = find(tokens.roles, name)
  return (
    <TableRow className="max-md:in-data-stacked:grid-cols-2 max-md:in-data-stacked:gap-y-2 max-md:in-data-stacked:py-4">
      <TableHead scope="row" className="max-md:col-span-2">
        <Name>{name}</Name>
      </TableHead>
      <TableCell className="max-md:in-data-stacked:even:text-left">
        <Colour mode="Light" value={light} />
      </TableCell>
      <TableCell>
        <Colour mode="Dark" value={dark} />
      </TableCell>
      <TableCell className="text-ink-muted max-md:in-data-stacked:even:text-left max-md:col-span-2">
        {children}
      </TableCell>
    </TableRow>
  )
}

/** Every colour pair that is checked, as it looks in light and dark. */
export const Contrast = () => {
  const modes = ['light', 'dark'] as const
  return (
    <Table mobile="scroll" className="mt-4">
      <TableHeader>
        <TableRow>
          <TableHead>Pair</TableHead>
          <TableHead className="w-28 max-md:w-20 max-md:px-2">Light</TableHead>
          <TableHead className="w-28 max-md:w-20 max-md:px-2">Dark</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {pairs.map(({ front, back, minimum }) => (
          <TableRow key={`${front} ${back}`}>
            <TableHead scope="row" className="font-normal">
              <Name>{front}</Name> on <Name>{back}</Name>
            </TableHead>
            {modes.map((mode) => {
              const color = find(tokens.roles, front)[mode]
              const backgroundColor = find(tokens.roles, back)[mode]
              // Rounded down, so that it never looks better than it is.
              const ratio = Math.floor(contrast(color, backgroundColor) * 10) / 10
              return (
                <TableCell key={mode} className="max-md:px-2">
                  <span
                    className="flex h-9 items-center justify-center gap-2 rounded-control border border-line font-semibold"
                    style={{
                      backgroundColor,
                      color: minimum === 3 ? find(tokens.roles, 'ink')[mode] : color,
                    }}
                  >
                    <span aria-hidden="true">
                      {minimum === 3 ? (
                        <span
                          className="block size-3.5 rounded-[4px] border-2"
                          style={{ borderColor: color }}
                        />
                      ) : (
                        'Aa'
                      )}
                    </span>
                    {ratio.toFixed(1)}
                  </span>
                </TableCell>
              )
            })}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/** A list of tokens that are shown by a sample each. */
export const Samples = ({ children }: GroupProps) => (
  <ul className="mt-4 grid">{parts(children)}</ul>
)

const sampleRow =
  'grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-x-8 gap-y-3 border-line border-t py-4 text-ui max-md:grid-cols-1'

export const TextStyle = ({ name, children }: TokenProps) => {
  const { value, lineHeight, weight, letterSpacing } = find(tokens.text, name)
  return (
    <li className={sampleRow}>
      <span style={{ fontSize: value, lineHeight, fontWeight: weight, letterSpacing }}>
        Plan the next release
      </span>
      <span className="grid gap-0.5">
        <Name>text-{name}</Name>
        <span className="font-normal">
          {pixels(value)}, line height {pixels(lineHeight)}, weight {weight}
        </span>
        <span className="font-normal text-ink-muted">{children}</span>
      </span>
    </li>
  )
}

export const Font = ({ name, children }: TokenProps) => {
  const { value } = find(tokens.fonts, name)
  return (
    <li className={sampleRow}>
      <span className="text-heading" style={{ fontFamily: value }}>
        {value.split(',')[0]?.replace(/["']|Variable/g, '')}
      </span>
      <span className="grid gap-0.5">
        <Name>font-{name}</Name>
        <span className="font-normal text-ink-muted">{children}</span>
      </span>
    </li>
  )
}

/** One step of Tailwind's own spacing scale, which Luntra limits itself to. */
export const Space = ({ step, children }: { step: number; children: ReactNode }) => (
  <li className="grid grid-cols-[1.5rem_3.5rem_4rem_minmax(0,1fr)] items-center gap-3 py-2 text-ui">
    <Name>{step}</Name>
    <span aria-hidden="true">
      <span className="block h-3.5 rounded-xs bg-primary-edge" style={{ width: step * 4 }} />
    </span>
    <span className="font-normal">{step * 4} px</span>
    <span className="font-normal text-ink-muted">{children}</span>
  </li>
)

/** Tokens that are shown side by side. */
export const Tiles = ({ children }: GroupProps) => (
  <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-6 text-ui">{parts(children)}</ul>
)

export const Radius = ({ name, children }: TokenProps) => {
  const { value } = find(tokens.radius, name)
  return (
    <li className="grid content-start gap-0.5">
      <span
        aria-hidden="true"
        className="mb-2 h-12 border-primary-edge border-t-2 border-l-2 bg-primary-subtle"
        style={{ borderTopLeftRadius: value }}
      />
      <Name>rounded-{name}</Name>
      <span className="font-normal">{pixels(value)}</span>
      <span className="font-normal text-ink-muted">{children}</span>
    </li>
  )
}

export const Shadow = ({ name, children }: TokenProps) => {
  if (!tokens.shadows.includes(name)) throw new Error(`The theme has no ${name} shadow`)
  return (
    <li
      className="grid content-start gap-0.5 rounded-card border border-line bg-overlay p-5"
      style={{ boxShadow: `var(--elevation-${name})` }}
    >
      <Name>shadow-{name}</Name>
      <span className="font-normal text-ink-muted">{children}</span>
    </li>
  )
}

/** A width, an effect or a timing, which has a value but nothing to show. */
export const Size = ({ name, children }: TokenProps) => {
  const { value } = find(tokens.sizes, name)
  const isWidth = !name.includes('-')
  return (
    <li className={sampleRow}>
      <span className="grid gap-0.5">
        <Name>{isWidth ? `w-${name}` : name}</Name>
        <span className="font-normal">{isWidth ? pixels(value) : value}</span>
      </span>
      <span className="font-normal text-ink-muted">{children}</span>
    </li>
  )
}
