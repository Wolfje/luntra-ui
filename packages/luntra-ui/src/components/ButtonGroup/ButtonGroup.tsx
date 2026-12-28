import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn, withClassName } from '../../lib/cn.js'
import { Separator, type SeparatorProps } from '../Separator/Separator.js'

const buttonGroupVariants = cva(
  'inline-flex max-w-full *:relative *:shrink-0 *:rounded-none *:focus-within:z-20 *:hover:z-10 *:focus-visible:z-20',
  {
    variants: {
      // The last one that shows: an open menu and a CopyButton
      // add helpers without a look of their own after their button.
      orientation: {
        horizontal:
          'items-stretch [&>:nth-last-child(1_of_:not([data-base-ui-focus-guard],[aria-owns],[role=status]))]:rounded-r-control *:not-first:-ml-px *:first:rounded-l-control *:[input]:w-auto *:[input]:min-w-0 *:[input]:flex-1 *:has-[>select]:w-auto',
        vertical:
          'flex-col [&>:nth-last-child(1_of_:not([data-base-ui-focus-guard],[aria-owns],[role=status]))]:rounded-b-control *:not-first:-mt-px *:first:rounded-t-control',
      },
    },
    defaultVariants: { orientation: 'horizontal' },
  },
)

export interface ButtonGroupProps
  extends ComponentProps<'div'>,
    VariantProps<typeof buttonGroupVariants> {}
export type ButtonGroupTextProps = ComponentProps<'span'>
export type ButtonGroupSeparatorProps = SeparatorProps

/** Joins buttons, menus, inputs and short text into one control. Name it with `aria-label`. */
export const ButtonGroup = ({ orientation, className, ...props }: ButtonGroupProps) => (
  // biome-ignore lint/a11y/useSemanticElements: a fieldset is for a form, and buttons are not always in one
  <div role="group" {...props} className={cn(buttonGroupVariants({ orientation }), className)} />
)

/** Short text in the group, such as `https://`. */
export const ButtonGroupText = ({ className, ...props }: ButtonGroupTextProps) => (
  <span
    {...props}
    className={cn(
      "inline-flex items-center gap-2 whitespace-nowrap border border-line-strong bg-sunken px-3 font-normal text-ink-muted text-ui max-md:text-base [&_svg:not([class*='size-'])]:size-4",
      className,
    )}
  />
)

/** A line between two buttons without a border, such as the halves of a split button. */
export const ButtonGroupSeparator = ({
  orientation = 'vertical',
  'aria-hidden': hidden = true,
  className,
  ...props
}: ButtonGroupSeparatorProps) => (
  <Separator
    {...props}
    aria-hidden={hidden}
    orientation={orientation}
    className={withClassName('z-20 bg-on-primary/35', className)}
  />
)
