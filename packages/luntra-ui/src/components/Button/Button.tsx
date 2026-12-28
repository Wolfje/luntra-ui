import { Button as BaseButton } from '@base-ui/react/button'
import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '../../lib/utils.js'

export const buttonVariants = cva(
  [
    'inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-control text-ui font-semibold transition-colors duration-150 ease-settle max-md:text-base',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
    'data-disabled:pointer-events-none data-disabled:opacity-45',
    "[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        primary: 'bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-active',
        secondary: 'border border-line-strong bg-surface text-ink hover:bg-hover',
        ghost: 'text-ink hover:bg-hover',
        danger: 'bg-danger-fill text-on-primary hover:bg-danger-fill-hover',
      },
      size: {
        sm: 'h-8 px-3 max-md:h-11',
        md: 'h-10 px-4 max-md:h-12',
        lg: 'h-12 px-5 text-base max-md:h-14',
        icon: 'size-10 max-md:size-12 aria-busy:[&_svg]:hidden',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

export interface ButtonProps
  extends ComponentProps<typeof BaseButton>,
    VariantProps<typeof buttonVariants> {
  /** Shows a spinner and ignores presses. The button keeps focus unless it is also disabled. */
  loading?: boolean
}

export function Button({
  variant,
  size,
  loading = false,
  disabled = false,
  focusableWhenDisabled = false,
  className,
  children,
  ...props
}: ButtonProps) {
  const isBusy = loading && !disabled
  const classes = cn(buttonVariants({ variant, size }), isBusy && 'data-disabled:opacity-100')

  return (
    <BaseButton
      {...props}
      aria-busy={loading || props['aria-busy']}
      disabled={disabled || loading}
      focusableWhenDisabled={focusableWhenDisabled || isBusy}
      // A function here only when the app passes one: React Server Components can't send functions.
      className={
        typeof className === 'function'
          ? (state) => cn(classes, className(state))
          : cn(classes, className)
      }
    >
      {loading && (
        <span
          aria-hidden="true"
          className="size-4 shrink-0 animate-spin motion-reduce:animate-none rounded-full border-2 border-current border-r-transparent"
        />
      )}
      {children}
    </BaseButton>
  )
}
