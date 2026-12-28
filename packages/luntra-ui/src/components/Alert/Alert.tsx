import { cva, type VariantProps } from 'class-variance-authority'
import { CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react'
import type { ComponentProps } from 'react'
import { cn } from '../../lib/cn.js'

const icons = {
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  destructive: CircleAlert,
}

const alertVariants = cva('flex gap-3 rounded-card p-4 font-normal text-ink text-ui', {
  variants: {
    variant: {
      info: 'bg-primary-subtle *:first:text-primary-ink',
      success: 'bg-success-subtle *:first:text-success',
      warning: 'bg-warning-subtle *:first:text-warning',
      destructive: 'bg-danger-subtle *:first:text-danger',
    },
  },
  defaultVariants: { variant: 'info' },
})

export interface AlertProps extends ComponentProps<'div'>, VariantProps<typeof alertVariants> {}
export type AlertTitleProps = ComponentProps<'strong'>
export type AlertDescriptionProps = ComponentProps<'span'>

/**
 * A message that stays on the page, next to what it is about.
 * Set `role="alert"` when it appears later, so that screen readers say it.
 */
export const Alert = ({ variant, className, children, ...props }: AlertProps) => {
  const Icon = icons[variant ?? 'info']
  return (
    <div {...props} className={cn(alertVariants({ variant }), className)}>
      <Icon aria-hidden="true" className="size-5 shrink-0" />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}

/** What happened, in a few words. */
export const AlertTitle = ({ className, ...props }: AlertTitleProps) => (
  <strong {...props} className={cn('font-semibold', className)} />
)

/** What it means, or what to do. It follows the title on the same line. */
export const AlertDescription = (props: AlertDescriptionProps) => (
  <>
    {' '}
    <span {...props} />
  </>
)
