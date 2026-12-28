import { Radio as BaseRadio } from '@base-ui/react/radio'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import type { ComponentProps } from 'react'
import { withClassName } from '../../lib/cn.js'

export type RadioGroupProps<Value = string> = BaseRadioGroup.Props<Value>
export type RadioGroupItemProps = ComponentProps<typeof BaseRadio.Root>

/** One choice from a few options that are all in view. */
export const RadioGroup = <Value = string>({ className, ...props }: RadioGroupProps<Value>) => (
  <BaseRadioGroup {...props} className={withClassName('grid gap-3', className)} />
)

/** One option. */
export const RadioGroupItem = ({ className, ...props }: RadioGroupItemProps) => (
  <BaseRadio.Root
    {...props}
    className={withClassName(
      'grid size-5 shrink-0 cursor-pointer place-content-center rounded-full border border-line-strong bg-surface focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 aria-invalid:border-danger data-checked:border-primary-edge data-checked:bg-primary data-disabled:cursor-default data-disabled:opacity-45 max-md:size-6',
      className,
    )}
  >
    <BaseRadio.Indicator className="size-2 rounded-full bg-on-primary" />
  </BaseRadio.Root>
)
