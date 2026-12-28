import { cva, type VariantProps } from 'class-variance-authority'
import { Children, type ComponentProps, Fragment } from 'react'
import { cn } from '../../lib/cn.js'

/** What screen readers say for symbols that they skip or read out oddly. */
const names: Record<string, string> = {
  '⌘': 'Command',
  '⇧': 'Shift',
  '⌥': 'Option',
  '⌃': 'Control',
  '↵': 'Enter',
  '⌫': 'Backspace',
  '↑': 'Up arrow',
  '↓': 'Down arrow',
  '←': 'Left arrow',
  '→': 'Right arrow',
}

const kbdVariants = cva(
  'relative inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-tag border border-line-strong bg-surface px-1 align-middle font-medium font-sans text-caption text-ink-muted leading-none',
  {
    variants: {
      variant: {
        default: '',
        plain: 'h-auto min-w-0 border-0 bg-transparent px-0 font-normal',
        inverse: 'border-current/40 bg-transparent text-inherit',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

export interface KbdProps extends ComponentProps<'kbd'>, VariantProps<typeof kbdVariants> {}

/** One key. `plain` is for menus, and `inverse` for tooltips and coloured buttons. */
export const Kbd = ({ variant, className, children, ...props }: KbdProps) => {
  const name = typeof children === 'string' ? names[children] : undefined
  return (
    <kbd {...props} className={cn(kbdVariants({ variant }), className)}>
      {name ? (
        <>
          <span aria-hidden="true">{children}</span>
          <span className="sr-only">{name}</span>
        </>
      ) : (
        children
      )}
    </kbd>
  )
}

export type KbdGroupProps = ComponentProps<'span'>

/** Keys that are pressed together. */
export const KbdGroup = ({ className, children, ...props }: KbdGroupProps) => (
  <span
    {...props}
    className={cn('inline-flex shrink-0 items-center gap-1 align-middle', className)}
  >
    {/* The spaces don't show, but keep screen readers from reading the keys as one word. */}
    {Children.toArray(children).map((key, index) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: the keys of a shortcut keep their place
      <Fragment key={index}>
        {index > 0 && ' '}
        {key}
      </Fragment>
    ))}
  </span>
)
