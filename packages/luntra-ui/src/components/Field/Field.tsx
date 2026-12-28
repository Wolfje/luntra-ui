import { Field as BaseField } from '@base-ui/react/field'
import { Fieldset as BaseFieldset } from '@base-ui/react/fieldset'
import { cva, type VariantProps } from 'class-variance-authority'
import { CircleAlert } from 'lucide-react'
import type { ComponentProps } from 'react'
import { cn, withClassName } from '../../lib/cn.js'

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
export type FieldContentProps = ComponentProps<'div'>
export type FieldSetProps = ComponentProps<typeof BaseFieldset.Root>
export type FieldLegendProps = ComponentProps<typeof BaseFieldset.Legend>
export type FieldGroupProps = ComponentProps<'div'>
export type FieldSeparatorProps = ComponentProps<'div'>

/** One control with its label, help text and error. It links them for screen readers. */
export function Field({ orientation, className, ...props }: FieldProps) {
  return (
    <BaseField.Root
      {...props}
      className={withClassName(fieldVariants({ orientation }), className)}
    />
  )
}

/** The control's visible name. */
export function FieldLabel({ className, ...props }: FieldLabelProps) {
  return (
    <BaseField.Label
      {...props}
      className={withClassName(
        'flex items-center gap-1.5 text-ink text-ui max-md:font-medium max-md:text-base',
        className,
      )}
    />
  )
}

/** Marks a field that can stay empty. Put it in the label, so that it is read with the name. */
export function FieldOptional({ className, ...props }: FieldOptionalProps) {
  return <span {...props} className={cn('font-normal text-caption text-ink-muted', className)} />
}

/** Help text, read out after the label. */
export function FieldDescription({ className, ...props }: FieldDescriptionProps) {
  return (
    <BaseField.Description
      {...props}
      className={withClassName('text-caption text-ink-muted', className)}
    />
  )
}

/**
 * Says what is wrong and how to fix it. It shows while it has a message or, with `match`,
 * when the browser finds that problem. Left empty, it shows the messages of Base UI's Form.
 */
export function FieldError({ className, children, match, ...props }: FieldErrorProps) {
  const classes = withClassName('flex items-start gap-1.5 text-caption text-danger', className)
  if (!children) return <BaseField.Error {...props} match={match} className={classes} />
  return (
    <BaseField.Error {...props} match={match ?? true} className={classes}>
      <CircleAlert aria-hidden="true" className="mt-px size-4 shrink-0" />
      <span>{children}</span>
    </BaseField.Error>
  )
}

/** Keeps a label and its help text together, beside the control. */
export function FieldContent({ className, ...props }: FieldContentProps) {
  return <div {...props} className={cn('grid flex-1 gap-0.5', className)} />
}

/** Fields that belong together, named by a FieldLegend. */
export function FieldSet({ className, ...props }: FieldSetProps) {
  return <BaseFieldset.Root {...props} className={withClassName('grid min-w-0 gap-4', className)} />
}

/** The name of a FieldSet. */
export function FieldLegend({ className, ...props }: FieldLegendProps) {
  return (
    <BaseFieldset.Legend
      {...props}
      className={withClassName('mb-1 text-heading text-ink', className)}
    />
  )
}

/** Puts even space between fields. */
export function FieldGroup({ className, ...props }: FieldGroupProps) {
  return <div {...props} className={cn('grid gap-5', className)} />
}

/** A line between fields, with or without a few words on it. */
export function FieldSeparator({ className, ...props }: FieldSeparatorProps) {
  return (
    <div
      {...props}
      className={cn(
        'flex items-center gap-3 text-caption text-ink-muted before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line empty:gap-0',
        className,
      )}
    />
  )
}
