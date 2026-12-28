'use client'

import { Progress as BaseProgress } from '@base-ui/react/progress'
import { type ComponentProps, createContext, use } from 'react'
import { withClassName } from '../../lib/cn.js'

export interface ProgressProps extends ComponentProps<typeof BaseProgress.Root> {
  /** How far it is in words, such as `9 of 14 files`. ProgressValue shows it, and screen readers say it. */
  valueText?: string
}
export type ProgressLabelProps = ComponentProps<typeof BaseProgress.Label>
export type ProgressValueProps = ComponentProps<typeof BaseProgress.Value>

const ValueTextContext = createContext<string | undefined>(undefined)

/**
 * How far a task is. Pass `null` as the value while the end isn't known.
 * Give it a ProgressLabel, or an `aria-label`.
 */
export const Progress = ({ valueText, className, children, ...props }: ProgressProps) => (
  <ValueTextContext value={valueText}>
    <BaseProgress.Root
      {...props}
      getAriaValueText={valueText === undefined ? props.getAriaValueText : () => valueText}
      className={withClassName('flex w-full flex-wrap items-baseline gap-x-3 gap-y-2', className)}
    >
      {children}
      <BaseProgress.Track className="relative h-2 w-full overflow-hidden rounded-full border border-line bg-sunken">
        <BaseProgress.Indicator className="h-full! rounded-full bg-primary-edge transition-[width] duration-300 ease-settle data-indeterminate:absolute data-indeterminate:w-2/5 data-indeterminate:animate-indeterminate motion-reduce:transition-none motion-reduce:data-indeterminate:w-full motion-reduce:data-indeterminate:animate-none motion-reduce:data-indeterminate:opacity-50" />
      </BaseProgress.Track>
    </BaseProgress.Root>
  </ValueTextContext>
)

/** What is happening, such as `Uploading 14 files`. */
export const ProgressLabel = ({ className, ...props }: ProgressLabelProps) => (
  <BaseProgress.Label {...props} className={withClassName('min-w-0 flex-1 text-ui', className)} />
)

/** The value, as a percentage unless you set `valueText`. */
export const ProgressValue = ({ className, children, ...props }: ProgressValueProps) => {
  const valueText = use(ValueTextContext)
  return (
    <BaseProgress.Value
      {...props}
      className={withClassName(
        'ms-auto font-normal text-ink-muted text-ui tabular-nums',
        className,
      )}
    >
      {children ?? (valueText === undefined ? undefined : () => valueText)}
    </BaseProgress.Value>
  )
}
