import { Form as BaseForm } from '@base-ui/react/form'
import type { ComponentProps } from 'react'
import { withClassName } from '../../lib/cn.js'

export type FormProps = ComponentProps<typeof BaseForm>

/**
 * A form that checks its fields when it is sent, and moves focus to the first one that is wrong.
 * `errors` puts what a server says at the fields with those names.
 */
export const Form = ({ className, ...props }: FormProps) => (
  <BaseForm {...props} className={withClassName('grid gap-7', className)} />
)
