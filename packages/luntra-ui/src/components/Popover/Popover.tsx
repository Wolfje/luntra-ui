import { Popover as BasePopover } from '@base-ui/react/popover'
import type { ComponentProps } from 'react'
import { withClassName } from '../../lib/cn.js'

export type PopoverProps = ComponentProps<typeof BasePopover.Root>
export type PopoverTriggerProps = ComponentProps<typeof BasePopover.Trigger>
export interface PopoverContentProps
  extends ComponentProps<typeof BasePopover.Popup>,
    Pick<
      ComponentProps<typeof BasePopover.Positioner>,
      'side' | 'sideOffset' | 'align' | 'alignOffset'
    > {}
export type PopoverTitleProps = ComponentProps<typeof BasePopover.Title>
export type PopoverDescriptionProps = ComponentProps<typeof BasePopover.Description>
export type PopoverCloseProps = ComponentProps<typeof BasePopover.Close>

/** A small panel beside a button. Holds the trigger and the content. */
export const Popover = (props: PopoverProps) => <BasePopover.Root {...props} />

/** Opens the popover. Pass a Button to `render`. */
export const PopoverTrigger = (props: PopoverTriggerProps) => <BasePopover.Trigger {...props} />

/** The panel. It moves to the other side when there is no room, and scrolls when it is too tall. */
export const PopoverContent = ({
  side,
  sideOffset = 8,
  align,
  alignOffset,
  className,
  ...props
}: PopoverContentProps) => (
  <BasePopover.Portal>
    <BasePopover.Positioner
      side={side}
      sideOffset={sideOffset}
      align={align}
      alignOffset={alignOffset}
      className="z-50"
    >
      <BasePopover.Popup
        {...props}
        className={withClassName(
          'max-h-(--available-height) w-64 overflow-y-auto rounded-card bg-overlay p-4 text-ink shadow-overlay transition-opacity duration-150 ease-settle focus-visible:outline-none data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none max-md:w-(--available-width)',
          className,
        )}
      />
    </BasePopover.Positioner>
  </BasePopover.Portal>
)

/** Names the popover for everyone, screen readers included. */
export const PopoverTitle = ({ className, ...props }: PopoverTitleProps) => (
  <BasePopover.Title
    {...props}
    className={withClassName('font-semibold text-ui max-md:text-base', className)}
  />
)

/** A short explanation below the title. */
export const PopoverDescription = ({ className, ...props }: PopoverDescriptionProps) => (
  <BasePopover.Description
    {...props}
    className={withClassName('mt-0.5 text-caption text-ink-muted', className)}
  />
)

/** Closes the popover. Pass a Button to `render`. */
export const PopoverClose = (props: PopoverCloseProps) => <BasePopover.Close {...props} />
