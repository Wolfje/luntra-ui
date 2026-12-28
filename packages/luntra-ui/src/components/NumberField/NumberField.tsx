import { NumberField as BaseNumberField } from '@base-ui/react/number-field'
import { Minus, MoveHorizontal, Plus } from 'lucide-react'
import type { ComponentProps } from 'react'
import { withClassName } from '../../lib/cn.js'
import { inputGroupClasses, inputGroupControlClasses } from '../InputGroup/InputGroup.js'

export type NumberFieldProps = ComponentProps<typeof BaseNumberField.Root>
export type NumberFieldGroupProps = ComponentProps<typeof BaseNumberField.Group>
export type NumberFieldInputProps = ComponentProps<typeof BaseNumberField.Input>
export type NumberFieldDecrementProps = ComponentProps<typeof BaseNumberField.Decrement>
export type NumberFieldIncrementProps = ComponentProps<typeof BaseNumberField.Increment>
export type NumberFieldScrubAreaProps = ComponentProps<typeof BaseNumberField.ScrubArea>

const buttonClasses =
  'grid w-10 shrink-0 cursor-pointer touch-manipulation select-none place-items-center self-stretch text-ink-muted hover:bg-hover hover:text-ink data-disabled:pointer-events-none data-disabled:opacity-45 max-md:w-12'

/** Holds the number, with its lowest and highest value, the step and how it is written. */
export const NumberField = ({ className, ...props }: NumberFieldProps) => (
  <BaseNumberField.Root {...props} className={withClassName('grid gap-1.5', className)} />
)

/** The frame around the input and its buttons. */
export const NumberFieldGroup = ({ className, ...props }: NumberFieldGroupProps) => (
  <BaseNumberField.Group {...props} className={withClassName(inputGroupClasses, className)} />
)

/** The input. On a phone it opens the keyboard with numbers. */
export const NumberFieldInput = ({ className, ...props }: NumberFieldInputProps) => (
  <BaseNumberField.Input
    {...props}
    className={withClassName(
      `${inputGroupControlClasses} px-2 text-center tabular-nums`,
      className,
    )}
  />
)

/** One step down. Hold it to keep counting. */
export const NumberFieldDecrement = ({
  'aria-label': label = 'Less',
  children,
  className,
  ...props
}: NumberFieldDecrementProps) => (
  <BaseNumberField.Decrement
    {...props}
    aria-label={label}
    className={withClassName(`${buttonClasses} rounded-l-[inherit]`, className)}
  >
    {children ?? <Minus aria-hidden="true" className="size-4" />}
  </BaseNumberField.Decrement>
)

/** One step up. Hold it to keep counting. */
export const NumberFieldIncrement = ({
  'aria-label': label = 'More',
  children,
  className,
  ...props
}: NumberFieldIncrementProps) => (
  <BaseNumberField.Increment
    {...props}
    aria-label={label}
    className={withClassName(`${buttonClasses} rounded-r-[inherit]`, className)}
  >
    {children ?? <Plus aria-hidden="true" className="size-4" />}
  </BaseNumberField.Increment>
)

/** Put the label in it. People can then drag the label sideways to change the number. */
export const NumberFieldScrubArea = ({
  children,
  className,
  ...props
}: NumberFieldScrubAreaProps) => (
  <BaseNumberField.ScrubArea
    {...props}
    className={withClassName(
      'flex w-fit cursor-ew-resize touch-none select-none items-center gap-1.5 *:cursor-ew-resize',
      className,
    )}
  >
    {children}
    <MoveHorizontal aria-hidden="true" className="size-4 text-ink-muted" />
    <BaseNumberField.ScrubAreaCursor className="text-ink drop-shadow-sm">
      <MoveHorizontal aria-hidden="true" className="size-5" />
    </BaseNumberField.ScrubAreaCursor>
  </BaseNumberField.ScrubArea>
)
