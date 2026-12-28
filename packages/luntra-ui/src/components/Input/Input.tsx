import { Input as BaseInput } from '@base-ui/react/input'
import type { ComponentProps } from 'react'
import { withClassName } from '../../lib/cn.js'

/** How a text field looks. Textarea and NativeSelect use it too. */
export const inputClasses =
  'block h-10 w-full min-w-0 rounded-control border border-line-strong bg-surface px-3 font-normal text-ink text-ui placeholder:text-ink-muted focus:outline-2 focus:outline-focus disabled:border-line disabled:bg-sunken disabled:text-ink-muted aria-invalid:border-danger max-md:h-12 max-md:text-base'

export type InputProps = ComponentProps<typeof BaseInput>

/** One line of text. Inside a Field, the label, help text and error are linked to it. */
export const Input = ({ className, ...props }: InputProps) => (
  <BaseInput {...props} className={withClassName(inputClasses, className)} />
)
