import { Radio as BaseRadio } from '@base-ui/react/radio'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import type { ComponentProps } from 'react'
import { withClassName } from '../../lib/cn.js'

/** One option is always chosen, so it needs a `value` or a `defaultValue`. */
export type SegmentedControlProps = Omit<
  ComponentProps<typeof BaseRadioGroup<string>>,
  'value' | 'defaultValue'
> &
  ({ value: string; defaultValue?: undefined } | { value?: undefined; defaultValue: string })
export interface SegmentedControlItemProps extends ComponentProps<typeof BaseRadio.Root<string>> {}

/** Switches between two to four views of the same content. Name it with `aria-label`. */
export const SegmentedControl = ({ className, ...props }: SegmentedControlProps) => (
  <BaseRadioGroup
    {...props}
    className={withClassName(
      'inline-flex max-w-full rounded-control border border-line bg-sunken p-1 max-md:flex',
      className,
    )}
  />
)

/** One view. */
export const SegmentedControlItem = ({ className, ...props }: SegmentedControlItemProps) => (
  <BaseRadio.Root
    {...props}
    className={withClassName(
      "inline-flex h-8 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-tag px-3 text-ink-muted text-ui hover:text-ink focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 data-checked:bg-overlay data-checked:text-ink data-checked:shadow-raised data-disabled:cursor-default data-disabled:opacity-45 max-md:h-11 max-md:flex-1 max-md:font-medium max-md:text-base [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
      className,
    )}
  />
)
