import { Switch as BaseSwitch } from '@base-ui/react/switch'
import type { ComponentProps } from 'react'
import { withClassName } from '../../lib/cn.js'

export type SwitchProps = ComponentProps<typeof BaseSwitch.Root>

/** A setting that applies at once. Its label says what is on, and stays the same. */
export const Switch = ({ className, ...props }: SwitchProps) => (
  <BaseSwitch.Root
    {...props}
    className={withClassName(
      'group flex h-6 w-10 shrink-0 cursor-pointer items-center rounded-full border border-line-strong bg-sunken px-0.75 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 aria-invalid:border-danger data-checked:border-primary-edge data-checked:bg-primary data-disabled:cursor-default data-disabled:opacity-45 motion-reduce:transition-none max-md:h-7 max-md:w-12',
      className,
    )}
  >
    <BaseSwitch.Thumb className="size-4 rounded-full bg-line-strong transition-transform duration-150 data-checked:translate-x-4 data-checked:bg-on-primary motion-reduce:transition-none max-md:size-5 max-md:data-checked:translate-x-5" />
  </BaseSwitch.Root>
)
