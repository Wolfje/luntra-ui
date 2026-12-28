import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '../../lib/cn.js'

const badgeVariants = cva(
  "inline-flex h-6 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-tag px-2 align-middle font-medium text-caption ring-1 ring-current/25 ring-inset [&_svg:not([class*='size-'])]:size-3.5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: 'bg-sunken text-ink-muted',
        info: 'bg-primary-subtle text-primary-ink',
        success: 'bg-success-subtle text-success',
        warning: 'bg-warning-subtle text-warning',
        destructive: 'bg-danger-subtle text-danger',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

export interface BadgeProps extends ComponentProps<'span'>, VariantProps<typeof badgeVariants> {}

/** A short status. The word carries the meaning, and the colour supports it. */
export const Badge = ({ variant, className, ...props }: BadgeProps) => (
  <span {...props} className={cn(badgeVariants({ variant }), className)} />
)
