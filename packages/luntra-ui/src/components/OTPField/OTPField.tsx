import { OTPField as BaseOTPField } from '@base-ui/react/otp-field'
import type { ComponentProps } from 'react'
import { cn, withClassName } from '../../lib/cn.js'

export type OTPFieldProps = ComponentProps<typeof BaseOTPField.Root>
export type OTPFieldInputProps = ComponentProps<typeof BaseOTPField.Input>
export type OTPFieldSeparatorProps = ComponentProps<'span'>

/** A short code. `length` is the number of boxes, and `autoSubmit` sends the form when it is full. */
export const OTPField = ({ className, ...props }: OTPFieldProps) => (
  <BaseOTPField.Root {...props} className={withClassName('flex items-center gap-2', className)} />
)

/** One box. The label names the first one, so give the others an `aria-label`. */
export const OTPFieldInput = ({ className, ...props }: OTPFieldInputProps) => (
  <BaseOTPField.Input
    {...props}
    className={withClassName(
      'size-11 min-w-0 rounded-control border border-line-strong bg-surface text-center font-semibold text-ink text-lg tabular-nums focus:outline-2 focus:outline-focus disabled:border-line disabled:bg-sunken disabled:text-ink-muted aria-invalid:border-danger max-md:h-13 max-md:max-w-16 max-md:flex-1 max-md:text-xl',
      className,
    )}
  />
)

/** A dash between two halves of the code, only for the eye. */
export const OTPFieldSeparator = ({ className, ...props }: OTPFieldSeparatorProps) => (
  <span
    aria-hidden="true"
    {...props}
    className={cn('h-0.5 w-2 shrink-0 rounded-full bg-line-strong', className)}
  />
)
