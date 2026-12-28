import { Field as BaseField } from '@base-ui/react/field'
import type { ComponentProps } from 'react'
import { cn } from '../../lib/cn.js'
import { inputClasses } from '../Input/Input.js'

export interface TextareaProps extends ComponentProps<'textarea'> {
  /** Makes the field taller as people type. Set a `max-h-*` class for the point where it scrolls. */
  autoGrow?: boolean
}

/** Several lines of text. Inside a Field, the label, help text and error are linked to it. */
export const Textarea = ({ autoGrow = false, rows = 3, className, ...props }: TextareaProps) => (
  <BaseField.Control
    // The control takes the props of an input, and hands them on to the textarea.
    {...(props as ComponentProps<typeof BaseField.Control>)}
    render={<textarea rows={rows} />}
    className={cn(
      inputClasses,
      'h-auto min-h-20 resize-y py-2 max-md:h-auto',
      autoGrow && 'field-sizing-content',
      className,
    )}
  />
)
