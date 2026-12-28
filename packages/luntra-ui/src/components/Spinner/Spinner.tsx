import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '../../lib/cn.js'

const spinnerVariants = cva(
  'relative inline-block shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent motion-reduce:animate-pulse',
  {
    variants: { size: { sm: 'size-4', default: 'size-6', lg: 'size-8 border-3' } },
    defaultVariants: { size: 'default' },
  },
)

export interface SpinnerProps
  extends Omit<ComponentProps<'span'>, 'children'>,
    VariantProps<typeof spinnerVariants> {
  /** What screen readers hear. Say what is loading, such as `Loading projects`. */
  label?: string
}

/**
 * Something is busy, for an unknown time. It takes the colour of the text around it.
 * Set `aria-hidden` when words next to it, or the busy control around it, already say so.
 */
export const Spinner = ({
  size,
  label = 'Loading',
  'aria-hidden': hidden,
  className,
  ...props
}: SpinnerProps) => {
  const isSilent = hidden === true || hidden === 'true'
  return (
    <span
      role={isSilent ? undefined : 'status'}
      {...props}
      aria-hidden={hidden}
      className={cn(spinnerVariants({ size }), className)}
    >
      {!isSilent && <span className="sr-only">{label}</span>}
    </span>
  )
}
