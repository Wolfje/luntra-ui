'use client'

import { Field as BaseField } from '@base-ui/react/field'
import { Fieldset as BaseFieldset } from '@base-ui/react/fieldset'
import { cva, type VariantProps } from 'class-variance-authority'
import { CircleAlert } from 'lucide-react'
import type { ComponentProps } from 'react'
import { cn, withClassName } from '../../lib/cn.js'
import { labelClasses } from '../Label/Label.js'

const fieldVariants = cva('', {
  variants: {
    orientation: {
      vertical: 'flex flex-col gap-1.5',
      horizontal: 'flex items-start justify-between gap-4 max-md:min-h-12',
      responsive:
        'grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] items-start gap-x-6 max-md:grid-cols-1 max-md:gap-y-2',
    },
  },
  defaultVariants: { orientation: 'vertical' },
})

export interface FieldProps
  extends ComponentProps<typeof BaseField.Root>,
    VariantProps<typeof fieldVariants> {}
export type FieldLabelProps = ComponentProps<typeof BaseField.Label>
export type FieldOptionalProps = ComponentProps<'span'>
export type FieldDescriptionProps = ComponentProps<typeof BaseField.Description>
export type FieldErrorProps = ComponentProps<typeof BaseField.Error>
export type FieldItemProps = ComponentProps<typeof BaseField.Item>
export type FieldChoiceProps = ComponentProps<typeof BaseField.Item>
export type FieldContentProps = ComponentProps<'div'>
export type FieldSetProps = ComponentProps<typeof BaseFieldset.Root>
export interface FieldLegendProps extends ComponentProps<typeof BaseFieldset.Legend> {
  /** `label` makes it look like the label of one field, for a group inside a form. */
  variant?: 'legend' | 'label'
}
export type FieldGroupProps = ComponentProps<'div'>
export type FieldSeparatorProps = ComponentProps<'div'>

/** One control with its label, help text and error. It links them for screen readers. */
export const Field = ({ orientation, className, ...props }: FieldProps) => (
  <BaseField.Root {...props} className={withClassName(fieldVariants({ orientation }), className)} />
)

/** The control's visible name. */
export const FieldLabel = ({ className, ...props }: FieldLabelProps) => (
  <BaseField.Label {...props} className={withClassName(labelClasses, className)} />
)

/** Marks a field that can stay empty. Put it in the label, so that it is read with the name. */
export const FieldOptional = ({ className, ...props }: FieldOptionalProps) => (
  <span {...props} className={cn('font-normal text-caption text-ink-muted', className)} />
)

/** Help text, read out after the label. */
export const FieldDescription = ({ className, ...props }: FieldDescriptionProps) => (
  <BaseField.Description
    {...props}
    className={withClassName('text-caption text-ink-muted', className)}
  />
)

/** What a browser can find. The rest comes from `validate` on the Field, or from a server. */
const browserChecks = [
  'badInput',
  'patternMismatch',
  'rangeOverflow',
  'rangeUnderflow',
  'stepMismatch',
  'tooLong',
  'tooShort',
  'typeMismatch',
  'valueMissing',
] as const

/**
 * Says what is wrong and how to fix it. It shows while it has a message or, with `match`,
 * when the browser finds that problem. Left empty, it shows the messages of the browser, of
 * `validate` and of a server. With `match="customError"` it leaves out those of the browser.
 */
export const FieldError = ({ className, children, match, ...props }: FieldErrorProps) => {
  const isOwnMessage = match === 'customError' && !children
  const error = (
    <BaseField.Error
      render={({ children: message, ...element }) => (
        <div {...element}>
          <CircleAlert aria-hidden="true" className="mt-px size-4 shrink-0" />
          <div className="min-w-0">{message}</div>
        </div>
      )}
      {...props}
      {...(children && { children })}
      match={isOwnMessage ? undefined : (match ?? (children ? true : undefined))}
      className={withClassName('flex items-start gap-1.5 text-caption text-danger', className)}
    />
  )
  if (!isOwnMessage) return error
  return (
    <BaseField.Validity>
      {({ validity }) => (browserChecks.some((check) => validity[check]) ? null : error)}
    </BaseField.Validity>
  )
}

/** One checkbox or radio in a group, with its own label and help text. */
export const FieldItem = ({ className, ...props }: FieldItemProps) => (
  <BaseField.Item
    {...props}
    className={withClassName(
      // On a phone the label covers the whole row, so that all of it can be pressed.
      'relative flex items-start gap-3 max-md:-my-1.5 max-md:min-h-12 max-md:py-3 max-md:[&_label]:after:absolute max-md:[&_label]:after:inset-0',
      className,
    )}
  />
)

/** A FieldItem as a card that can be pressed anywhere, for choices that need a line of text. */
export const FieldChoice = ({ className, ...props }: FieldChoiceProps) => (
  <BaseField.Item
    {...props}
    className={withClassName(
      'relative flex items-start gap-3 rounded-control border border-line-strong bg-surface p-4 hover:bg-hover has-data-checked:border-primary-edge has-data-checked:bg-primary-subtle has-data-disabled:bg-sunken [&_label]:after:absolute [&_label]:after:inset-0 [&_label]:after:cursor-pointer',
      className,
    )}
  />
)

/** Keeps a label and its help text together, beside the control. */
export const FieldContent = ({ className, ...props }: FieldContentProps) => (
  <div {...props} className={cn('grid flex-1 gap-0.5', className)} />
)

/**
 * Fields that belong together, named by a FieldLegend. Its gap gives way to that of a
 * CheckboxGroup or RadioGroup passed to `render`.
 */
export const FieldSet = ({ className, ...props }: FieldSetProps) => (
  <BaseFieldset.Root
    {...props}
    className={withClassName('grid min-w-0 [:where(&)]:gap-4', className)}
  />
)

/** The name of a FieldSet. */
export const FieldLegend = ({ variant = 'legend', className, ...props }: FieldLegendProps) => (
  <BaseFieldset.Legend
    {...props}
    className={withClassName(
      variant === 'label' ? labelClasses : 'mb-1 text-heading text-ink',
      className,
    )}
  />
)

/** Puts even space between fields. */
export const FieldGroup = ({ className, ...props }: FieldGroupProps) => (
  <div {...props} className={cn('grid gap-5', className)} />
)

/** A line between fields, with or without a few words on it. */
export const FieldSeparator = ({ className, ...props }: FieldSeparatorProps) => (
  <div
    {...props}
    className={cn(
      'flex items-center gap-3 text-caption text-ink-muted before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line empty:gap-0',
      className,
    )}
  />
)
