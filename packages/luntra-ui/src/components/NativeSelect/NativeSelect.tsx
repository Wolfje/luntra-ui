import { Field as BaseField } from '@base-ui/react/field'
import { ChevronDown } from 'lucide-react'
import type { ComponentProps } from 'react'
import { cn } from '../../lib/cn.js'
import { inputClasses } from '../Input/Input.js'

export type NativeSelectProps = ComponentProps<'select'>
export type NativeSelectOptionProps = ComponentProps<'option'>
export type NativeSelectOptGroupProps = ComponentProps<'optgroup'>

/** A choice that opens the browser's own list. `className` goes to the box around it. */
export const NativeSelect = ({ className, ...props }: NativeSelectProps) => (
  <div className={cn('relative w-full rounded-control', className)}>
    <BaseField.Control
      // The control takes the props of an input, and hands them on to the select.
      {...(props as ComponentProps<typeof BaseField.Control>)}
      render={<select />}
      className={cn(inputClasses, 'cursor-pointer appearance-none rounded-[inherit] pr-9')}
    />
    <ChevronDown
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-3 my-auto size-4"
    />
  </div>
)

/** One option. */
export const NativeSelectOption = ({ className, ...props }: NativeSelectOptionProps) => (
  <option {...props} className={cn('bg-surface text-ink', className)} />
)

/** Options under a heading, set with `label`. */
export const NativeSelectOptGroup = ({ className, ...props }: NativeSelectOptGroupProps) => (
  <optgroup {...props} className={cn('bg-surface text-ink', className)} />
)
