'use client'

import { PreviewCard as BasePreviewCard } from '@base-ui/react/preview-card'
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  use,
  useId,
  useRef,
  useState,
} from 'react'
import { withClassName } from '../../lib/cn.js'

export interface HoverCardProps
  extends Omit<
    ComponentProps<typeof BasePreviewCard.Root>,
    'children' | 'handle' | 'triggerId' | 'defaultTriggerId'
  > {
  children?: ReactNode
}
export type HoverCardTriggerProps = Omit<
  ComponentProps<typeof BasePreviewCard.Trigger>,
  'handle' | 'payload'
>
export interface HoverCardContentProps
  extends Omit<ComponentProps<typeof BasePreviewCard.Popup>, 'id'>,
    Pick<
      ComponentProps<typeof BasePreviewCard.Positioner>,
      'side' | 'sideOffset' | 'align' | 'alignOffset'
    > {}

const HoverCardContext = createContext<{
  handle: BasePreviewCard.Handle<unknown>
  open: boolean
  /** The id of the card, which the trigger also refers to. */
  id: string
} | null>(null)

const useHoverCard = () => {
  const context = use(HoverCardContext)
  if (!context) throw new Error('The parts of a HoverCard must be inside <HoverCard>.')
  return context
}

/** What Tab stops at inside the card. */
const tabStops = (card: Element | null) =>
  Array.from(
    card?.querySelectorAll<HTMLElement>(
      ':is(a[href],button,input,select,textarea,[tabindex]):not([tabindex="-1"],:disabled)',
    ) ?? [],
  )

const focusTrigger = (id: string) =>
  document.querySelector<HTMLElement>(`[aria-controls="${id}"]`)?.focus()

/** More about something, for people who point at it. Holds the trigger and the content. */
export const HoverCard = ({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  children,
  ...props
}: HoverCardProps) => {
  const [handle] = useState(() => BasePreviewCard.createHandle<unknown>())
  const [openState, setOpenState] = useState(defaultOpen)
  const id = useId()
  const open = openProp ?? openState
  return (
    <HoverCardContext value={{ handle, open, id }}>
      <BasePreviewCard.Root
        {...props}
        handle={handle}
        open={open}
        onOpenChange={(next, details) => {
          onOpenChange?.(next, details)
          if (!details.isCanceled) setOpenState(next)
        }}
      >
        {children}
      </BasePreviewCard.Root>
    </HoverCardContext>
  )
}

/**
 * What people point at, move to with the keyboard, or tap. A button, unless it has an `href`
 * or you pass something else to `render`. Tapping a link follows it.
 */
export const HoverCardTrigger = ({
  delay = 500,
  closeDelay = 200,
  id,
  render,
  className,
  onPointerDown,
  onClick,
  onKeyDown,
  ...props
}: HoverCardTriggerProps) => {
  const { handle, open, id: cardId } = useHoverCard()
  const ownId = useId()
  const isTouch = useRef(false)
  return (
    <BasePreviewCard.Trigger
      {...props}
      id={id ?? ownId}
      handle={handle}
      delay={delay}
      closeDelay={closeDelay}
      aria-expanded={open}
      aria-controls={cardId}
      onPointerDown={(event) => {
        onPointerDown?.(event)
        isTouch.current = event.pointerType === 'touch'
      }}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented || event.currentTarget.matches('a[href]')) return
        if (!open) handle.open(event.currentTarget.id)
        else if (isTouch.current) handle.close()
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.defaultPrevented || !open || event.key !== 'Tab' || event.shiftKey) return
        // The card is at the end of the page, so Tab needs help to get into it.
        const [first] = tabStops(document.getElementById(cardId))
        if (!first) return
        event.preventDefault()
        first.focus()
      }}
      render={render ?? (props.href === undefined ? <button type="button" /> : undefined)}
      className={
        render
          ? className
          : withClassName(
              'inline cursor-pointer rounded-tag font-medium underline decoration-line-strong decoration-dotted underline-offset-4 hover:decoration-solid focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 data-popup-open:decoration-solid',
              className,
            )
      }
    />
  )
}

/** The card. It stays while people move into it, and moves to the other side when there is no room. */
export const HoverCardContent = ({
  side,
  sideOffset = 8,
  align = 'start',
  alignOffset,
  className,
  onKeyDown,
  ...props
}: HoverCardContentProps) => {
  const { id } = useHoverCard()
  return (
    <BasePreviewCard.Portal>
      <BasePreviewCard.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        className="z-50"
      >
        <BasePreviewCard.Popup
          {...props}
          role={props.role ?? 'group'}
          id={id}
          onKeyDown={(event) => {
            onKeyDown?.(event)
            if (event.key === 'Escape') focusTrigger(id)
            if (event.defaultPrevented || event.key !== 'Tab') return
            const stops = tabStops(event.currentTarget)
            if (event.target !== (event.shiftKey ? stops[0] : stops.at(-1))) return
            // Going back stops at the trigger. Going on, the browser moves to what follows the trigger.
            if (event.shiftKey) event.preventDefault()
            focusTrigger(id)
          }}
          className={withClassName(
            'max-h-(--available-height) w-72 overflow-y-auto rounded-card bg-overlay p-4 font-normal text-ink text-ui shadow-overlay transition duration-150 ease-settle focus-visible:outline-none data-ending-style:opacity-0 data-starting-style:translate-y-1 data-starting-style:opacity-0 motion-reduce:transition-none max-md:w-(--available-width)',
            className,
          )}
        />
      </BasePreviewCard.Positioner>
    </BasePreviewCard.Portal>
  )
}
