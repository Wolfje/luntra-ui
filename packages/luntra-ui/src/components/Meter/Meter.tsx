'use client'

import { Meter as BaseMeter } from '@base-ui/react/meter'
import { cva, type VariantProps } from 'class-variance-authority'
import { type ComponentProps, createContext, use } from 'react'
import { withClassName } from '../../lib/cn.js'

const indicatorVariants = cva(
  'h-full! rounded-full transition-[width] duration-300 ease-settle motion-reduce:transition-none',
  {
    variants: {
      variant: {
        default: 'bg-primary-edge',
        success: 'bg-success',
        warning: 'bg-warning',
        destructive: 'bg-danger',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

export interface MeterProps
  extends ComponentProps<typeof BaseMeter.Root>,
    VariantProps<typeof indicatorVariants> {
  /** The value in words, such as `12.8 of 20 GB`. MeterValue shows it, and screen readers say it. */
  valueText?: string
}
export type MeterLabelProps = ComponentProps<typeof BaseMeter.Label>
export type MeterValueProps = ComponentProps<typeof BaseMeter.Value>

const ValueTextContext = createContext<string | undefined>(undefined)

/**
 * How full something is. For how far a task is, use a Progress.
 * Give it a MeterLabel, or an `aria-label`.
 */
export const Meter = ({ variant, valueText, className, children, ...props }: MeterProps) => (
  <ValueTextContext value={valueText}>
    <BaseMeter.Root
      {...props}
      getAriaValueText={valueText === undefined ? props.getAriaValueText : () => valueText}
      className={withClassName('flex w-full flex-wrap items-baseline gap-x-3 gap-y-2', className)}
    >
      {children}
      <BaseMeter.Track className="relative h-2 w-full overflow-hidden rounded-full border border-line bg-sunken">
        <BaseMeter.Indicator className={indicatorVariants({ variant })} />
      </BaseMeter.Track>
    </BaseMeter.Root>
  </ValueTextContext>
)

/** What it measures. */
export const MeterLabel = ({ className, ...props }: MeterLabelProps) => (
  <BaseMeter.Label {...props} className={withClassName('min-w-0 flex-1 text-ui', className)} />
)

/** The value, as a percentage unless you set `valueText`. */
export const MeterValue = ({ className, children, ...props }: MeterValueProps) => {
  const valueText = use(ValueTextContext)
  return (
    <BaseMeter.Value
      {...props}
      className={withClassName(
        'ms-auto font-normal text-ink-muted text-ui tabular-nums',
        className,
      )}
    >
      {children ?? (valueText === undefined ? undefined : () => valueText)}
    </BaseMeter.Value>
  )
}
