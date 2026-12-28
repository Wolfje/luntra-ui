import { Toggle as BaseToggle } from '@base-ui/react/toggle'
import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { withClassName } from '../../lib/cn.js'

const toggleVariants = cva(
  [
    'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-control text-ink-muted text-ui transition-colors duration-150 ease-settle hover:bg-hover hover:text-ink max-md:font-medium max-md:text-base',
    'data-pressed:bg-primary-subtle data-pressed:text-primary-ink',
    'focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2',
    'data-disabled:pointer-events-none data-disabled:opacity-45',
    "[&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        default: 'data-pressed:ring-1 data-pressed:ring-current/25 data-pressed:ring-inset',
        outline: 'border border-line-strong bg-surface text-ink data-pressed:border-primary-edge',
      },
      // The least width keeps one icon square.
      size: {
        sm: 'h-8 min-w-8 rounded-tag px-2 max-md:h-11 max-md:min-w-11',
        default: 'h-10 min-w-10 px-3 max-md:h-12 max-md:min-w-12',
        lg: 'h-12 min-w-12 px-4 max-md:h-14 max-md:min-w-14',
      },
    },
    compoundVariants: [
      // Makes room for the border.
      { variant: 'outline', size: 'sm', className: 'px-1.75' },
      { variant: 'outline', size: 'default', className: 'px-2.75' },
      { variant: 'outline', size: 'lg', className: 'px-3.75' },
    ],
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

export interface ToggleProps
  extends ComponentProps<typeof BaseToggle>,
    VariantProps<typeof toggleVariants> {}

/** A button that stays on or off. Keep its label the same in both states. */
export const Toggle = ({ variant, size, className, ...props }: ToggleProps) => (
  <BaseToggle {...props} className={withClassName(toggleVariants({ variant, size }), className)} />
)
