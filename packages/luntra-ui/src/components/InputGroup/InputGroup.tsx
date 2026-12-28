'use client'

import { Input as BaseInput } from '@base-ui/react/input'
import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps, MouseEvent } from 'react'
import { cn, withClassName } from '../../lib/cn.js'
import { Button, type ButtonProps } from '../Button/Button.js'
import { Textarea, type TextareaProps } from '../Textarea/Textarea.js'

/** The frame around a field with parts in it. Combobox and NumberField use it too. */
export const inputGroupClasses =
  'flex w-full min-w-0 flex-wrap items-center rounded-control border border-line-strong bg-surface text-ink has-[:is(input,textarea,select):focus]:outline-2 has-[:is(input,textarea,select):focus]:outline-focus has-[:is(input,textarea):disabled]:border-line has-aria-invalid:border-danger has-[:is(input,textarea):disabled]:bg-sunken'

/** The field inside the frame, which has no border of its own. */
export const inputGroupControlClasses =
  'h-9.5 min-w-0 flex-1 rounded-[inherit] bg-transparent px-3 font-normal text-ink text-ui outline-none placeholder:text-ink-muted disabled:text-ink-muted max-md:h-11.5 max-md:text-base'

const inputGroupAddonVariants = cva(
  "flex cursor-text select-none items-center gap-0.5 font-normal text-ink-muted text-ui max-md:text-base [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      align: {
        'inline-start': 'order-first shrink-0 pl-3',
        'inline-end': 'order-last shrink-0 pr-3 has-[>button:last-child]:pr-1',
        'block-end':
          'order-last w-full gap-2 border-line border-t p-1.5 pl-3 has-[>button:first-child]:pl-1.5',
      },
    },
    defaultVariants: { align: 'inline-start' },
  },
)

export type InputGroupProps = ComponentProps<'div'>
export type InputGroupInputProps = ComponentProps<typeof BaseInput>
export type InputGroupTextareaProps = TextareaProps
export interface InputGroupAddonProps
  extends ComponentProps<'div'>,
    VariantProps<typeof inputGroupAddonVariants> {}
export type InputGroupTextProps = ComponentProps<'span'>
export type InputGroupButtonProps = ButtonProps

/** One field with icons, short text or small buttons in it. */
export const InputGroup = ({ className, ...props }: InputGroupProps) => (
  // biome-ignore lint/a11y/useSemanticElements: a fieldset is for several fields
  <div role="group" {...props} className={cn(inputGroupClasses, className)} />
)

/** The input of the group. Inside a Field, the label, help text and error are linked to it. */
export const InputGroupInput = ({ className, ...props }: InputGroupInputProps) => (
  <BaseInput {...props} className={withClassName(inputGroupControlClasses, className)} />
)

/** The textarea of the group. */
export const InputGroupTextarea = ({ className, ...props }: InputGroupTextareaProps) => (
  <Textarea
    {...props}
    className={cn(
      inputGroupControlClasses,
      'h-auto w-auto resize-none border-0 py-2.5 focus:outline-none max-md:h-auto',
      className,
    )}
  />
)

/** A press on an icon or text goes to the field, as it does in a plain input. */
const focusField = (event: MouseEvent<HTMLDivElement>) => {
  if ((event.target as Element).closest('a, button, input, select, textarea')) return
  event.preventDefault()
  event.currentTarget.parentElement
    ?.querySelector<HTMLElement>('input:not([aria-hidden]), textarea')
    ?.focus()
}

/** Icons, text or buttons at the start, at the end, or in a row below the field. */
export const InputGroupAddon = ({
  align,
  onMouseDown,
  className,
  ...props
}: InputGroupAddonProps) => (
  // biome-ignore lint/a11y/noStaticElementInteractions: a shortcut for the mouse, the field is a Tab stop
  <div
    {...props}
    onMouseDown={(event) => {
      onMouseDown?.(event)
      if (!event.defaultPrevented) focusField(event)
    }}
    className={cn(inputGroupAddonVariants({ align }), className)}
  />
)

/** Short text in an addon, such as `https://` or `12 results`. */
export const InputGroupText = ({ className, ...props }: InputGroupTextProps) => (
  <span {...props} className={cn('flex items-center gap-1.5 whitespace-nowrap', className)} />
)

/** A small button in an addon. With only an icon it needs an `aria-label`. */
export const InputGroupButton = ({
  variant = 'ghost',
  size = 'icon',
  className,
  ...props
}: InputGroupButtonProps) => (
  <Button
    {...props}
    variant={variant}
    size={size}
    className={withClassName(
      cn(
        'rounded-tag font-normal',
        size === 'icon' ? 'size-8 max-md:size-11' : 'h-8 px-2 max-md:h-11',
        variant === 'ghost' && 'text-ink-muted hover:text-ink',
      ),
      className,
    )}
  />
)
