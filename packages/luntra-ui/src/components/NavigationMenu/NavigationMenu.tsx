'use client'

import { NavigationMenu as BaseNavigationMenu } from '@base-ui/react/navigation-menu'
import { Popover as BasePopover } from '@base-ui/react/popover'
import { useRender } from '@base-ui/react/use-render'
import { ChevronDown, Menu, X } from 'lucide-react'
import {
  type ComponentProps,
  type CSSProperties,
  createContext,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  use,
  useCallback,
  useRef,
  useState,
} from 'react'
import { cn } from '../../lib/cn.js'
import { useSmallScreen } from '../../lib/use-small-screen.js'
import { Button } from '../Button/Button.js'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../Collapsible/Collapsible.js'

export interface NavigationMenuProps extends ComponentProps<'nav'> {
  /** The name of the button that opens the links on small screens, for screen readers. */
  menuLabel?: string
}
export type NavigationMenuListProps = ComponentProps<'ul'>
export type NavigationMenuItemProps = ComponentProps<'li'>
export type NavigationMenuTriggerProps = Omit<ComponentProps<'button'>, 'type' | 'value'>
export type NavigationMenuContentProps = ComponentProps<'div'>
export interface NavigationMenuLinkProps extends ComponentProps<'a'> {
  /** Your router's link. */
  render?: ReactElement
  /** Marks the current page, by colour and for screen readers. */
  active?: boolean
  /** Goes before the name, inside a panel. */
  icon?: ReactNode
  /** A short line about the page, inside a panel. */
  description?: ReactNode
}

/** Closes the links on small screens. It is undefined on other screens. */
const CloseContext = createContext<(() => void) | undefined>(undefined)

const PanelContext = createContext(false)

const ringClasses =
  'focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2'

const barClasses = cn(
  'inline-flex h-10 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-control px-3 text-ink text-ui hover:bg-hover aria-[current=page]:text-primary-ink data-popup-open:bg-hover',
  ringClasses,
)

/** A row between lines, in the list of a small screen. */
const rowClasses =
  'flex h-14 items-center font-medium text-base text-ink aria-[current=page]:text-primary-ink'

/** The links behind a button. They fill the screen below the header. */
const SmallNavigationMenu = ({
  'aria-label': label,
  menuLabel,
  className,
  children,
  ...props
}: NavigationMenuProps) => {
  const triggerRef = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [top, setTop] = useState(0)
  const close = useCallback(() => setOpen(false), [])

  const onOpenChange = (next: boolean) => {
    const trigger = triggerRef.current
    const header = trigger?.closest('header') ?? trigger
    if (header) setTop(header.getBoundingClientRect().bottom)
    setOpen(next)
  }

  return (
    <BasePopover.Root open={open} onOpenChange={onOpenChange}>
      <BasePopover.Trigger
        ref={triggerRef}
        render={<Button variant="ghost" size="icon" aria-label={menuLabel} />}
      >
        {open ? (
          <X aria-hidden="true" className="size-5" />
        ) : (
          <Menu aria-hidden="true" className="size-5" />
        )}
      </BasePopover.Trigger>
      <BasePopover.Portal>
        <BasePopover.Positioner
          style={{ '--navigation-top': `${top}px` } as CSSProperties}
          // The exclamation marks win from the place that Base UI sets in `style`.
          className="fixed! inset-x-0! top-(--navigation-top)! bottom-0! transform-none! z-40 w-full!"
        >
          <BasePopover.Popup
            aria-label={menuLabel}
            className="size-full overflow-y-auto overscroll-contain bg-canvas px-5 pt-1 pb-5 text-ink outline-none transition-opacity duration-150 ease-settle data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none"
          >
            <CloseContext value={close}>
              <nav {...props} aria-label={label} className={cn('grid gap-5', className)}>
                {children}
              </nav>
            </CloseContext>
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  )
}

/** The links at the top of a website. On small screens they are behind a menu button. */
export const NavigationMenu = ({
  'aria-label': label = 'Main',
  menuLabel = 'Menu',
  className,
  children,
  ...props
}: NavigationMenuProps) => {
  if (useSmallScreen()) {
    return (
      <SmallNavigationMenu
        {...props}
        aria-label={label}
        menuLabel={menuLabel}
        className={className}
      >
        {children}
      </SmallNavigationMenu>
    )
  }
  return (
    // Hidden until the browser knows that the screen is small and shows the button.
    <BaseNavigationMenu.Root
      {...props}
      aria-label={label}
      className={cn('flex items-center gap-1 max-md:hidden', className)}
    >
      {children}
      <BaseNavigationMenu.Portal>
        <BaseNavigationMenu.Positioner
          sideOffset={8}
          align="start"
          collisionPadding={12}
          className="z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-200 ease-settle before:absolute before:inset-x-0 before:-top-2 before:h-2 data-instant:transition-none motion-reduce:transition-none"
        >
          <BaseNavigationMenu.Popup className="h-(--popup-height) w-(--popup-width) rounded-card bg-overlay text-ink shadow-overlay transition-[opacity,width,height] duration-200 ease-settle data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none">
            <BaseNavigationMenu.Viewport className="relative size-full overflow-hidden rounded-[inherit]" />
          </BaseNavigationMenu.Popup>
        </BaseNavigationMenu.Positioner>
      </BaseNavigationMenu.Portal>
    </BaseNavigationMenu.Root>
  )
}

/** Holds the items. */
export const NavigationMenuList = ({ className, ...props }: NavigationMenuListProps) =>
  use(CloseContext) ? (
    <ul {...props} className={className} />
  ) : (
    <BaseNavigationMenu.List {...props} className={cn('flex items-center gap-1', className)} />
  )

/** Holds one link, or a trigger with its content. */
export const NavigationMenuItem = ({ className, ...props }: NavigationMenuItemProps) =>
  use(CloseContext) ? (
    <Collapsible render={<li {...props} />} className={cn('border-line border-b', className)} />
  ) : (
    <BaseNavigationMenu.Item {...props} className={className} />
  )

/** Opens a panel with links. On small screens the links open in place. */
export const NavigationMenuTrigger = ({
  className,
  children,
  ...props
}: NavigationMenuTriggerProps) =>
  use(CloseContext) ? (
    <CollapsibleTrigger {...props} className={cn('max-md:h-14', className)}>
      {children}
    </CollapsibleTrigger>
  ) : (
    <BaseNavigationMenu.Trigger {...props} className={cn(barClasses, className)}>
      {children}
      <BaseNavigationMenu.Icon className="transition-transform duration-200 ease-settle data-popup-open:rotate-180 motion-reduce:transition-none">
        <ChevronDown aria-hidden="true" className="size-4" />
      </BaseNavigationMenu.Icon>
    </BaseNavigationMenu.Trigger>
  )

/** The panel. It holds NavigationMenuLinks, two beside each other. */
export const NavigationMenuContent = ({
  className,
  children,
  ...props
}: NavigationMenuContentProps) => {
  const isSmall = use(CloseContext) !== undefined
  return (
    <PanelContext value={true}>
      {isSmall ? (
        <CollapsibleContent {...props}>
          <div className={cn('-mx-1 pb-3', className)}>{children}</div>
        </CollapsibleContent>
      ) : (
        <BaseNavigationMenu.Content
          {...props}
          className={cn('grid w-xl max-w-[calc(100vw-1.5rem)] grid-cols-2 gap-1 p-2', className)}
        >
          {children}
        </BaseNavigationMenu.Content>
      )}
    </PanelContext>
  )
}

const SmallLink = ({ active, onClick, render, ...props }: NavigationMenuLinkProps) => {
  const close = use(CloseContext)
  return useRender({
    defaultTagName: 'a',
    render,
    props: {
      ...props,
      // Left out when unset, so that a router's link can mark itself.
      ...(active === undefined ? {} : { 'aria-current': active ? 'page' : undefined }),
      onClick: (event: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(event)
        if (!event.defaultPrevented) close?.()
      },
    },
  })
}

const AnyLink = (props: NavigationMenuLinkProps) =>
  use(CloseContext) ? <SmallLink {...props} /> : <BaseNavigationMenu.Link {...props} closeOnClick />

/** A link in the bar or in a panel. Pass your router's link to `render`. */
export const NavigationMenuLink = ({
  icon,
  description,
  className,
  children,
  ...props
}: NavigationMenuLinkProps) => {
  const isSmall = use(CloseContext) !== undefined
  const isInPanel = use(PanelContext)
  if (!isInPanel) {
    return (
      <AnyLink
        {...props}
        className={cn(isSmall ? [rowClasses, ringClasses] : barClasses, className)}
      >
        {children}
      </AnyLink>
    )
  }
  return (
    <AnyLink
      {...props}
      className={cn(
        'group/link flex items-start gap-3 rounded-control p-3 hover:bg-hover',
        ringClasses,
        // The panel cuts off what sticks out.
        'focus-visible:-outline-offset-2',
        className,
      )}
    >
      {icon && (
        <span className="mt-0.5 shrink-0 text-primary-ink [&_svg:not([class*='size-'])]:size-5">
          {icon}
        </span>
      )}
      <span>
        <span className="block font-semibold text-ui group-aria-[current=page]/link:text-primary-ink max-md:text-base">
          {children}
        </span>
        {description && (
          <>
            {' '}
            <span className="block text-caption text-ink-muted">{description}</span>
          </>
        )}
      </span>
    </AnyLink>
  )
}
