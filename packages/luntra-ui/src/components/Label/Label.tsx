import type { ComponentProps } from 'react'
import { cn } from '../../lib/cn.js'

/** How a label looks. FieldLabel uses it too, so the two can't differ. */
export const labelClasses =
  'flex items-center gap-1.5 text-ink text-ui max-md:font-medium max-md:text-base'

export type LabelProps = ComponentProps<'label'>

/** Names a control, through `htmlFor` or by wrapping it. Inside a Field, use FieldLabel. */
export const Label = ({ className, ...props }: LabelProps) => (
  // biome-ignore lint/a11y/noLabelWithoutControl: the app passes the control, or its id
  <label {...props} className={cn(labelClasses, className)} />
)
