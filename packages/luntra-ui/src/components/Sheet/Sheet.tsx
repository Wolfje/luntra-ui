'use client'

import { Drawer as BaseDrawer } from '@base-ui/react/drawer'
import { cva } from 'class-variance-authority'
import { X } from 'lucide-react'
import { type ComponentProps, createContext, use } from 'react'
import { cn, withClassName } from '../../lib/cn.js'
import { Button } from '../Button/Button.js'

type Side = 'left' | 'right' | 'top' | 'bottom'

const swipeDirections = { left: 'left', right: 'right', top: 'up', bottom: 'down' } as const

const SideContext = createContext<Side>('right')

export interface SheetProps
  extends Omit<
    ComponentProps<typeof BaseDrawer.Root>,
    'swipeDirection' | 'snapPoints' | 'defaultSnapPoint' | 'snapPoint' | 'onSnapPointChange'
  > {
  /** The edge it opens from. A swipe towards that edge closes it. */
  side?: Side
}
export type SheetTriggerProps = ComponentProps<typeof BaseDrawer.Trigger>
export type SheetContentProps = ComponentProps<typeof BaseDrawer.Popup>
export interface SheetHeaderProps extends ComponentProps<'div'> {
  /** The name of the close button, for screen readers. */
  closeLabel?: string
}
export type SheetTitleProps = ComponentProps<typeof BaseDrawer.Title>
export type SheetDescriptionProps = ComponentProps<typeof BaseDrawer.Description>
export type SheetBodyProps = ComponentProps<'div'>
export type SheetFooterProps = ComponentProps<'div'>
export type SheetCloseProps = ComponentProps<typeof BaseDrawer.Close>

// `transform`, not Tailwind's `translate`, because Base UI sets `transform` itself during a swipe.
const sheetVariants = cva(
  'fixed z-50 flex flex-col bg-overlay text-ink shadow-overlay transition-transform duration-200 ease-settle focus-visible:outline-none data-swiping:select-none data-swiping:transition-none motion-reduce:transition-none',
  {
    variants: {
      side: {
        right:
          'inset-y-0 right-0 w-full max-w-sm [transform:translateX(var(--drawer-swipe-movement-x))] rounded-l-dialog data-ending-style:[transform:translateX(100%)] data-starting-style:[transform:translateX(100%)] max-md:w-[88%]',
        left: 'inset-y-0 left-0 w-full max-w-sm [transform:translateX(var(--drawer-swipe-movement-x))] rounded-r-dialog data-ending-style:[transform:translateX(-100%)] data-starting-style:[transform:translateX(-100%)] max-md:w-[88%]',
        top: 'inset-x-0 top-0 max-h-[85%] [transform:translateY(var(--drawer-swipe-movement-y))] rounded-b-dialog data-ending-style:[transform:translateY(-100%)] data-starting-style:[transform:translateY(-100%)]',
        bottom:
          'inset-x-0 bottom-0 max-h-[85%] [transform:translateY(var(--drawer-swipe-movement-y))] rounded-t-dialog data-ending-style:[transform:translateY(100%)] data-starting-style:[transform:translateY(100%)]',
      },
    },
  },
)

const Handle = () => (
  <span
    aria-hidden="true"
    className="my-2 h-1 w-9 shrink-0 self-center rounded-full bg-line-strong"
  />
)

/** A panel from an edge of the screen. Holds the trigger and the content. */
export const Sheet = ({ side = 'right', ...props }: SheetProps) => (
  <SideContext value={side}>
    <BaseDrawer.Root {...props} swipeDirection={swipeDirections[side]} />
  </SideContext>
)

/** Opens the sheet. Pass a Button to `render`. */
export const SheetTrigger = (props: SheetTriggerProps) => <BaseDrawer.Trigger {...props} />

/** The panel, over a see-through layer. At the top and bottom it shows a handle to swipe. */
export const SheetContent = ({ className, children, ...props }: SheetContentProps) => {
  const side = use(SideContext)
  return (
    <BaseDrawer.Portal>
      <BaseDrawer.Backdrop className="fixed inset-0 z-50 bg-scrim backdrop-blur-scrim transition-opacity duration-200 ease-settle data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
      <BaseDrawer.Viewport className="fixed inset-0 z-50 overflow-hidden">
        <BaseDrawer.Popup {...props} className={withClassName(sheetVariants({ side }), className)}>
          {side === 'bottom' && <Handle />}
          {/* Lets people select text with a mouse, where a drag would move the sheet. */}
          <BaseDrawer.Content className="flex min-h-0 flex-1 flex-col">
            {children}
          </BaseDrawer.Content>
          {side === 'top' && <Handle />}
        </BaseDrawer.Popup>
      </BaseDrawer.Viewport>
    </BaseDrawer.Portal>
  )
}

/** Holds the title and description, with a close button beside them. */
export const SheetHeader = ({
  closeLabel = 'Close',
  className,
  children,
  ...props
}: SheetHeaderProps) => (
  <div
    {...props}
    className={cn('flex shrink-0 items-start gap-3 pt-5 pr-4 pb-4 pl-6 max-md:pl-5', className)}
  >
    <div className="grid min-w-0 flex-1 gap-1">{children}</div>
    <BaseDrawer.Close render={<Button variant="ghost" size="icon" aria-label={closeLabel} />}>
      <X aria-hidden="true" />
    </BaseDrawer.Close>
  </div>
)

/** Names the sheet. Every sheet needs one, or an `aria-label` on SheetContent. */
export const SheetTitle = ({ className, ...props }: SheetTitleProps) => (
  <BaseDrawer.Title {...props} className={withClassName('text-heading', className)} />
)

/** Says what the sheet is for. */
export const SheetDescription = ({ className, ...props }: SheetDescriptionProps) => (
  <BaseDrawer.Description
    {...props}
    className={withClassName('font-normal text-ink-muted text-ui', className)}
  />
)

/** The content. It scrolls between the header and the footer. */
export const SheetBody = ({ className, ...props }: SheetBodyProps) => (
  <div
    {...props}
    className={cn(
      'min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pt-1 pb-6 max-md:px-5',
      className,
    )}
  />
)

/** Holds the buttons, with the main one last. It stays in view while the body scrolls. */
export const SheetFooter = ({ className, ...props }: SheetFooterProps) => (
  <div
    {...props}
    className={cn(
      'flex shrink-0 justify-end gap-3 border-line border-t px-6 py-4 max-md:px-5 max-md:*:flex-1',
      className,
    )}
  />
)

/** Closes the sheet. Pass a Button to `render`. */
export const SheetClose = (props: SheetCloseProps) => <BaseDrawer.Close {...props} />
