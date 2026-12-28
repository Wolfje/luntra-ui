import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip'
import type { ComponentProps } from 'react'
import { withClassName } from '../../lib/cn.js'

export type TooltipProviderProps = ComponentProps<typeof BaseTooltip.Provider>
export type TooltipProps = ComponentProps<typeof BaseTooltip.Root>
export type TooltipTriggerProps = ComponentProps<typeof BaseTooltip.Trigger>
export interface TooltipContentProps
  extends ComponentProps<typeof BaseTooltip.Popup>,
    Pick<
      ComponentProps<typeof BaseTooltip.Positioner>,
      'side' | 'sideOffset' | 'align' | 'alignOffset'
    > {}

/** Put it around the app once. After one tooltip has opened, the next opens without a delay. */
export const TooltipProvider = ({ delay = 500, ...props }: TooltipProviderProps) => (
  <BaseTooltip.Provider {...props} delay={delay} />
)

/** Names a control that only has an icon. Holds the trigger and the content. */
export const Tooltip = (props: TooltipProps) => <BaseTooltip.Root {...props} />

/** The control to name. Pass it to `render`, with its own `aria-label`. */
export const TooltipTrigger = (props: TooltipTriggerProps) => <BaseTooltip.Trigger {...props} />

/** A few words beside the control. It moves to the other side when there is no room. */
export const TooltipContent = ({
  side,
  sideOffset = 8,
  align,
  alignOffset,
  className,
  ...props
}: TooltipContentProps) => (
  <BaseTooltip.Portal>
    <BaseTooltip.Positioner
      side={side}
      sideOffset={sideOffset}
      align={align}
      alignOffset={alignOffset}
      className="z-50"
    >
      <BaseTooltip.Popup
        {...props}
        className={withClassName(
          'inline-flex max-w-64 items-center gap-2 rounded-tag bg-ink px-2.5 py-1.5 text-caption text-ink-inverse',
          className,
        )}
      />
    </BaseTooltip.Positioner>
  </BaseTooltip.Portal>
)
