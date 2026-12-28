import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox'
import { CheckboxGroup as BaseCheckboxGroup } from '@base-ui/react/checkbox-group'
import { Check, Minus } from 'lucide-react'
import type { ComponentProps } from 'react'
import { withClassName } from '../../lib/cn.js'

export type CheckboxProps = ComponentProps<typeof BaseCheckbox.Root>
export type CheckboxGroupProps = ComponentProps<typeof BaseCheckboxGroup>

/** A box to tick. `indeterminate` shows a dash, for when some of the choices below it are on. */
export const Checkbox = ({ className, ...props }: CheckboxProps) => (
  <BaseCheckbox.Root
    {...props}
    className={withClassName(
      'group grid size-5 shrink-0 cursor-pointer place-content-center rounded-[5px] border border-line-strong bg-surface text-on-primary focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 aria-invalid:border-danger data-checked:border-primary-edge data-indeterminate:border-primary-edge data-checked:bg-primary data-indeterminate:bg-primary data-disabled:cursor-default data-disabled:opacity-45 max-md:size-6',
      className,
    )}
  >
    <BaseCheckbox.Indicator className="[&_svg]:size-4 [&_svg]:stroke-3">
      <Minus aria-hidden="true" className="not-group-data-indeterminate:hidden" />
      <Check aria-hidden="true" className="group-data-indeterminate:hidden" />
    </BaseCheckbox.Indicator>
  </BaseCheckbox.Root>
)

/**
 * Checkboxes that share one value, a list of what is on. For a checkbox that turns them all on
 * or off, pass `allValues` and add a Checkbox with `parent`.
 */
export const CheckboxGroup = ({ className, ...props }: CheckboxGroupProps) => (
  <BaseCheckboxGroup {...props} className={withClassName('grid gap-3', className)} />
)
