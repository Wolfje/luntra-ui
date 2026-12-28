'use client'

import { Collapsible } from '@base-ui/react/collapsible'
import { Dialog } from '@base-ui/react/dialog'
import { mergeProps } from '@base-ui/react/merge-props'
import { Popover } from '@base-ui/react/popover'
import { Tooltip } from '@base-ui/react/tooltip'
import { useRender } from '@base-ui/react/use-render'
import { ChevronRight, Menu, PanelLeft } from 'lucide-react'
import {
  type ComponentProps,
  createContext,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  use,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react'
import { cn } from '../../lib/cn.js'
import { Button, type ButtonProps } from '../Button/Button.js'

/** Tailwind's `max-md`, where the sidebar is a drawer. */
const smallScreen = '(width < 48rem)'

function watchScreen(onChange: () => void) {
  const query = window.matchMedia(smallScreen)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

function useIsSmallScreen() {
  return useSyncExternalStore(
    watchScreen,
    () => window.matchMedia(smallScreen).matches,
    () => false,
  )
}

interface SidebarState {
  /** Whether the names show beside the icons. Small screens use the drawer instead. */
  open: boolean
  setOpen: (open: boolean) => void
  isMobile: boolean
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  /** Collapses or opens the sidebar, or the drawer on a small screen. */
  toggleSidebar: () => void
  sidebarId: string
}

const SidebarContext = createContext<SidebarState | undefined>(undefined)

/** Reads and changes the sidebar from anywhere inside `SidebarProvider`. */
export function useSidebar() {
  const state = use(SidebarContext)
  if (!state) throw new Error('Sidebar parts need a SidebarProvider around them.')
  return state
}

/** Whether these parts are inside a sidebar that is collapsed to icons. */
const IconsOnlyContext = createContext(false)

export interface SidebarProviderProps extends ComponentProps<'div'> {
  /** Whether it starts with the names showing. */
  defaultOpen?: boolean
  /** Whether the names show. Use with `onOpenChange` to keep the state yourself. */
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

/** Holds the sidebar and the page beside it. */
export function SidebarProvider({
  defaultOpen = true,
  open: controlledOpen,
  onOpenChange,
  className,
  ...props
}: SidebarProviderProps) {
  const [ownOpen, setOwnOpen] = useState(defaultOpen)
  const [drawerOpen, setOpenMobile] = useState(false)
  const isMobile = useIsSmallScreen()
  const sidebarId = useId()
  const open = controlledOpen ?? ownOpen
  const openMobile = isMobile && drawerOpen

  const setOpen = useCallback(
    (next: boolean) => {
      setOwnOpen(next)
      onOpenChange?.(next)
    },
    [onOpenChange],
  )
  const toggleSidebar = useCallback(() => {
    if (isMobile) setOpenMobile(!openMobile)
    else setOpen(!open)
  }, [isMobile, open, openMobile, setOpen])

  const state = useMemo(
    () => ({ open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar, sidebarId }),
    [open, setOpen, isMobile, openMobile, toggleSidebar, sidebarId],
  )
  return (
    <SidebarContext value={state}>
      <Tooltip.Provider delay={0}>
        <div {...props} className={cn('flex min-h-svh w-full', className)} />
      </Tooltip.Provider>
    </SidebarContext>
  )
}

export interface SidebarProps extends ComponentProps<'nav'> {
  /** `icon` collapses to icons. `none` always shows the names. Both are a drawer on small screens. */
  collapsible?: 'icon' | 'none'
}

/**
 * The app's navigation: beside the page, or a drawer on small screens.
 * Control or Command with B toggles it.
 */
export function Sidebar({
  collapsible = 'icon',
  'aria-label': label = 'Main',
  className,
  children,
  ...props
}: SidebarProps) {
  const { open, isMobile, openMobile, setOpenMobile, toggleSidebar, sidebarId } = useSidebar()

  // Not when there is nothing to toggle, because browsers use these keys too.
  const canToggle = isMobile || collapsible === 'icon'
  useEffect(() => {
    if (!canToggle) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== 'b' || !(event.ctrlKey || event.metaKey)) return
      if (event.shiftKey || event.altKey || event.defaultPrevented) return
      // Text editors use the same keys for bold.
      if (event.target instanceof HTMLElement && event.target.isContentEditable) return
      event.preventDefault()
      toggleSidebar()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [canToggle, toggleSidebar])

  if (isMobile) {
    return (
      <Dialog.Root open={openMobile} onOpenChange={setOpenMobile}>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-scrim backdrop-blur-scrim transition-opacity duration-200 ease-settle data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
          <Dialog.Popup
            id={sidebarId}
            aria-label={label}
            className="fixed inset-y-0 left-0 z-50 w-drawer max-w-[calc(100vw-3rem)] shadow-overlay transition-transform duration-200 ease-settle focus-visible:outline-none data-ending-style:-translate-x-full data-starting-style:-translate-x-full motion-reduce:transition-none"
          >
            <nav
              {...props}
              aria-label={label}
              className={cn(
                'flex flex-col bg-sidebar text-sidebar-ink inset-shadow-sidebar',
                className,
                'h-full w-full',
              )}
            >
              {children}
            </nav>
            <Dialog.Close className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:top-2 focus-visible:right-2 focus-visible:rounded-control focus-visible:bg-overlay focus-visible:px-3 focus-visible:py-2 focus-visible:text-ink focus-visible:text-ui focus-visible:outline-2 focus-visible:outline-focus">
              Close
            </Dialog.Close>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    )
  }

  const iconsOnly = collapsible === 'icon' && !open
  return (
    <IconsOnlyContext value={iconsOnly}>
      <nav
        {...props}
        id={sidebarId}
        aria-label={label}
        data-collapsed={iconsOnly ? '' : undefined}
        className={cn(
          // Hidden until the browser knows that the screen is small and uses the drawer.
          'group/sidebar sticky top-0 flex h-svh w-sidebar shrink-0 flex-col bg-sidebar text-sidebar-ink inset-shadow-sidebar transition-[width] duration-200 ease-settle data-collapsed:w-rail motion-reduce:transition-none max-md:hidden',
          className,
        )}
      >
        {children}
      </nav>
    </IconsOnlyContext>
  )
}

export type SidebarTriggerProps = ButtonProps

/** Collapses or opens the sidebar, or the drawer on a small screen. */
export function SidebarTrigger({ onClick, ...props }: SidebarTriggerProps) {
  const { open, isMobile, openMobile, toggleSidebar, sidebarId } = useSidebar()
  const isExpanded = isMobile ? openMobile : open
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Toggle sidebar"
      {...props}
      aria-expanded={isExpanded}
      aria-controls={!isMobile || openMobile ? sidebarId : undefined}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) toggleSidebar()
      }}
    >
      <PanelLeft aria-hidden="true" className="size-5 max-md:hidden" />
      <Menu aria-hidden="true" className="size-5 md:hidden" />
    </Button>
  )
}

export type SidebarInsetProps = ComponentProps<'div'>

/** The page beside the sidebar. */
export function SidebarInset({ className, ...props }: SidebarInsetProps) {
  return (
    <div {...props} className={cn('flex min-w-0 flex-1 flex-col bg-canvas text-ink', className)} />
  )
}

export type SidebarHeaderProps = ComponentProps<'div'>

/** Stays at the top, for the app's name. */
export function SidebarHeader({ className, ...props }: SidebarHeaderProps) {
  return <div {...props} className={cn('p-3 pb-0', className)} />
}

export type SidebarContentProps = ComponentProps<'div'>

/** Holds the groups, and scrolls when they don't fit. */
export function SidebarContent({ className, ...props }: SidebarContentProps) {
  return (
    <div
      {...props}
      className={cn(
        'grid min-h-0 flex-1 grid-cols-1 content-start gap-3 overflow-y-auto p-3',
        className,
      )}
    />
  )
}

export type SidebarFooterProps = ComponentProps<'div'>

/** Stays at the bottom, for the person who is signed in. */
export function SidebarFooter({ className, ...props }: SidebarFooterProps) {
  return <div {...props} className={cn('border-sidebar-line border-t p-3 pt-2', className)} />
}

const GroupLabelContext = createContext<((id: string | undefined) => void) | undefined>(undefined)

export type SidebarGroupProps = ComponentProps<'div'>

/** Pages that belong together. */
export function SidebarGroup(props: SidebarGroupProps) {
  const [labelId, setLabelId] = useState<string>()
  return (
    <GroupLabelContext value={setLabelId}>
      {/* biome-ignore lint/a11y/useSemanticElements: a fieldset is for form controls, not for links */}
      <div role="group" aria-labelledby={labelId} {...props} />
    </GroupLabelContext>
  )
}

export type SidebarGroupLabelProps = ComponentProps<'div'>

/** Names a group. It becomes a line when the sidebar is collapsed to icons. */
export function SidebarGroupLabel({ id, className, ...props }: SidebarGroupLabelProps) {
  const ownId = useId()
  const labelId = id ?? ownId
  const setLabelId = use(GroupLabelContext)
  useEffect(() => {
    setLabelId?.(labelId)
    return () => setLabelId?.(undefined)
  }, [labelId, setLabelId])
  return (
    <div
      {...props}
      id={labelId}
      className={cn(
        'flex h-8 items-center whitespace-nowrap px-3 font-medium text-caption',
        'group-data-collapsed/sidebar:mx-1 group-data-collapsed/sidebar:mb-3 group-data-collapsed/sidebar:h-px group-data-collapsed/sidebar:overflow-hidden group-data-collapsed/sidebar:bg-sidebar-line group-data-collapsed/sidebar:p-0 group-data-collapsed/sidebar:text-transparent',
        className,
      )}
    />
  )
}

export type SidebarMenuProps = ComponentProps<'ul'>

/** A list of pages. */
export function SidebarMenu({ className, ...props }: SidebarMenuProps) {
  return <ul {...props} className={cn('grid grid-cols-1 gap-0.5', className)} />
}

export type SidebarMenuItemProps = ComponentProps<'li'>

/** Holds one page. */
export function SidebarMenuItem(props: SidebarMenuItemProps) {
  return <li {...props} />
}

const itemClasses = cn(
  'relative flex h-10 w-full cursor-pointer items-center gap-3 rounded-control px-3 text-start text-ui hover:bg-sidebar-hover max-md:h-12 max-md:text-base',
  'aria-[current=page]:bg-sidebar-active aria-[current=page]:font-semibold aria-[current=page]:text-sidebar-on-active',
  // The current page is one of the pages below this item.
  'aria-[current=true]:font-semibold aria-[current=true]:text-sidebar-on-active group-data-collapsed/sidebar:aria-[current=true]:bg-sidebar-active',
  'focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2',
  "[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
)

/** Shows the name beside an icon while the names are hidden. */
function NameOnHover({
  name,
  disabled,
  children,
}: {
  name: ReactNode
  disabled: boolean
  children: ReactElement
}) {
  return (
    <Tooltip.Root disabled={disabled}>
      <Tooltip.Trigger render={children} />
      <Tooltip.Portal>
        <Tooltip.Positioner side="right" sideOffset={12} className="z-50">
          <Tooltip.Popup className="rounded-tag bg-ink px-2.5 py-1.5 text-caption text-ink-inverse">
            {name}
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  )
}

/** The icon, the name and the badge. Collapsed to icons, the name stays for screen readers. */
function ItemContent({
  icon,
  badge,
  children,
}: {
  icon?: ReactNode
  badge?: ReactNode
  children?: ReactNode
}) {
  return (
    <>
      {icon}
      <span className="min-w-0 flex-1 truncate group-data-collapsed/sidebar:sr-only">
        {children}
      </span>
      {badge !== undefined && (
        <>
          {' '}
          <span className="font-normal text-caption tabular-nums group-data-collapsed/sidebar:sr-only">
            {badge}
          </span>
          <span
            aria-hidden="true"
            className="absolute top-1.5 right-1.5 hidden size-2 rounded-full bg-primary-edge group-data-collapsed/sidebar:block"
          />
        </>
      )}
    </>
  )
}

const PopupContext = createContext<(() => void) | undefined>(undefined)

/** Closes what covers the page once someone picks a link in it. */
function useCloseOnPick() {
  const { setOpenMobile } = useSidebar()
  const closePopup = use(PopupContext)
  return (event: MouseEvent<HTMLElement>) => {
    if (!(event.currentTarget instanceof HTMLAnchorElement)) return
    setOpenMobile(false)
    closePopup?.()
  }
}

export interface SidebarMenuButtonProps extends useRender.ComponentProps<'button'> {
  /** Shows on its own when the sidebar is collapsed to icons. */
  icon?: ReactNode
  /** A short count or word after the name. It becomes a dot when collapsed to icons. */
  badge?: ReactNode
  /** Marks the current page, by colour and for screen readers. */
  isActive?: boolean
  /** `lg` is for the app's name and the signed-in person, with an icon of up to 32 pixels. */
  size?: 'default' | 'lg'
}

/** One page. Pass your router's link to `render`. */
export function SidebarMenuButton({
  icon,
  badge,
  isActive,
  size = 'default',
  render,
  className,
  children,
  ...props
}: SidebarMenuButtonProps) {
  const iconsOnly = use(IconsOnlyContext)
  const closeOnPick = useCloseOnPick()
  const button = useRender({
    defaultTagName: 'button',
    render,
    props: mergeProps<'button'>(
      {
        type: render ? undefined : 'button',
        // Left out when unset, so that a router's link can mark itself.
        ...(isActive === undefined ? {} : { 'aria-current': isActive ? 'page' : undefined }),
        onClick: closeOnPick,
        className: cn(itemClasses, size === 'lg' && 'h-12 px-1 text-ink', className),
        children: (
          <ItemContent icon={icon} badge={badge}>
            {children}
          </ItemContent>
        ),
      },
      props,
    ),
  })
  return (
    <NameOnHover name={children} disabled={!iconsOnly}>
      {button}
    </NameOnHover>
  )
}

export interface SidebarMenuSubProps extends Omit<ComponentProps<'li'>, 'children'> {
  /** The name of the item that opens the pages. */
  label: ReactNode
  icon?: ReactNode
  /** Whether the pages show at first. */
  defaultOpen?: boolean
  /** Marks that the current page is one of these. */
  isActive?: boolean
  /** The pages, each in a `SidebarMenuSubItem`. */
  children: ReactNode
}

/** An item with pages below it. Collapsed to icons, the pages open in a popup beside it. */
export function SidebarMenuSub({
  label,
  icon,
  defaultOpen = false,
  isActive = false,
  children,
  ...props
}: SidebarMenuSubProps) {
  const iconsOnly = use(IconsOnlyContext)
  const [open, setOpen] = useState(defaultOpen)
  const [popupOpen, setPopupOpen] = useState(false)
  const closePopup = useCallback(() => setPopupOpen(false), [])
  const marks = { className: itemClasses, 'aria-current': isActive ? true : undefined }

  if (iconsOnly) {
    return (
      <li {...props}>
        <Popover.Root open={popupOpen} onOpenChange={setPopupOpen}>
          <NameOnHover name={label} disabled={popupOpen}>
            <Popover.Trigger {...marks}>
              <ItemContent icon={icon}>{label}</ItemContent>
            </Popover.Trigger>
          </NameOnHover>
          <Popover.Portal>
            <Popover.Positioner side="right" align="start" sideOffset={12} className="z-50">
              <Popover.Popup className="w-48 rounded-card bg-overlay p-1.5 text-ink shadow-overlay focus-visible:outline-none">
                <Popover.Title
                  render={<div />}
                  className="px-3 py-1.5 font-normal text-caption text-ink-muted"
                >
                  {label}
                </Popover.Title>
                <PopupContext value={closePopup}>
                  <ul className="grid gap-0.5">{children}</ul>
                </PopupContext>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      </li>
    )
  }

  return (
    <Collapsible.Root open={open} onOpenChange={setOpen} render={<li {...props} />}>
      <Collapsible.Trigger {...marks} className={cn(marks.className, 'group/sub')}>
        <ItemContent icon={icon}>{label}</ItemContent>
        <ChevronRight
          aria-hidden="true"
          className="transition-transform duration-200 ease-settle group-data-panel-open/sub:rotate-90 motion-reduce:transition-none"
        />
      </Collapsible.Trigger>
      <Collapsible.Panel
        render={<ul />}
        className="my-1 ml-5 grid gap-0.5 border-sidebar-line border-l pl-3"
      >
        {children}
      </Collapsible.Panel>
    </Collapsible.Root>
  )
}

export type SidebarMenuSubItemProps = ComponentProps<'li'>

/** Holds one page inside `SidebarMenuSub`. */
export function SidebarMenuSubItem(props: SidebarMenuSubItemProps) {
  return <li {...props} />
}

export type SidebarMenuSubButtonProps = Omit<SidebarMenuButtonProps, 'icon' | 'size'>

/** One page inside `SidebarMenuSub`. Pass your router's link to `render`. */
export function SidebarMenuSubButton({ className, ...props }: SidebarMenuSubButtonProps) {
  return (
    // The names always show here, also in the popup beside the icons.
    <IconsOnlyContext value={false}>
      <SidebarMenuButton {...props} className={cn('h-9 max-md:h-11', className)} />
    </IconsOnlyContext>
  )
}
