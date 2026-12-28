import { Field as BaseField } from '@base-ui/react/field'
import { PasswordFieldPreview as BasePasswordField } from '@base-ui/react/password-field'
import { Circle, CircleCheck, Eye, EyeOff } from 'lucide-react'
import type { ComponentProps } from 'react'
import { cn, withClassName } from '../../lib/cn.js'
import { buttonVariants } from '../Button/Button.js'
import { inputGroupClasses, inputGroupControlClasses } from '../InputGroup/InputGroup.js'

export type PasswordFieldProps = ComponentProps<typeof BasePasswordField.Root>
export type PasswordFieldGroupProps = ComponentProps<typeof BasePasswordField.Group>
export type PasswordFieldInputProps = ComponentProps<typeof BasePasswordField.Input>
export type PasswordFieldToggleProps = ComponentProps<typeof BasePasswordField.Toggle>
export type PasswordFieldRulesProps = ComponentProps<'ul'>
export interface PasswordFieldRuleProps extends ComponentProps<'li'> {
  /** Whether the password follows this rule. */
  met: boolean
  /** What screen readers hear after a rule that is met. */
  metLabel?: string
  /** What screen readers hear after a rule that isn't met. */
  unmetLabel?: string
}

/**
 * A password that people can show.
 *
 * @beta A preview: Base UI can still change the part under it.
 */
export const PasswordField = (props: PasswordFieldProps) => <BasePasswordField.Root {...props} />

/** The frame around the input and its button. */
export const PasswordFieldGroup = ({ className, ...props }: PasswordFieldGroupProps) => (
  <BasePasswordField.Group {...props} className={withClassName(inputGroupClasses, className)} />
)

/** The input. For a new password, set `autoComplete="new-password"`. */
export const PasswordFieldInput = ({ className, ...props }: PasswordFieldInputProps) => (
  <BasePasswordField.Input
    {...props}
    className={withClassName(inputGroupControlClasses, className)}
  />
)

/** Shows and hides the password. */
export const PasswordFieldToggle = ({
  'aria-label': label = 'Show password',
  className,
  ...props
}: PasswordFieldToggleProps) => (
  <BasePasswordField.Toggle
    {...props}
    aria-label={label}
    className={withClassName(
      cn(
        buttonVariants({ variant: 'ghost', size: 'icon' }),
        'mr-1 size-8 rounded-tag text-ink-muted hover:text-ink max-md:size-11',
      ),
      className,
    )}
  >
    <BasePasswordField.ToggleIndicator match="off">
      <Eye aria-hidden="true" />
    </BasePasswordField.ToggleIndicator>
    <BasePasswordField.ToggleIndicator match="on">
      <EyeOff aria-hidden="true" />
    </BasePasswordField.ToggleIndicator>
  </BasePasswordField.Toggle>
)

/** What a new password needs. Inside a Field, screen readers hear it with the input. */
export const PasswordFieldRules = ({ className, ...props }: PasswordFieldRulesProps) => (
  <BaseField.Description
    render={<ul {...props} aria-live="polite" className={cn('grid gap-1.5', className)} />}
  />
)

/** One rule. It turns green once the password follows it. */
export const PasswordFieldRule = ({
  met,
  metLabel = 'met',
  unmetLabel = 'not met yet',
  className,
  children,
  ...props
}: PasswordFieldRuleProps) => {
  const Icon = met ? CircleCheck : Circle

  return (
    <li
      aria-atomic="true"
      {...props}
      data-met={met ? '' : undefined}
      className={cn(
        'flex items-center gap-1.5 text-caption text-ink-muted data-met:text-success',
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-3.5 shrink-0" />
      <span>
        {children}
        <span className="sr-only">, {met ? metLabel : unmetLabel}</span>
      </span>
    </li>
  )
}
