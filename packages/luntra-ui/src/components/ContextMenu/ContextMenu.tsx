import { ContextMenu as BaseContextMenu } from '@base-ui/react/context-menu'
import type { ComponentProps } from 'react'
import { withClassName } from '../../lib/cn.js'
import {
  DropdownMenuCheckboxItem,
  type DropdownMenuCheckboxItemProps,
  DropdownMenuContent,
  type DropdownMenuContentProps,
  DropdownMenuGroup,
  type DropdownMenuGroupProps,
  DropdownMenuItem,
  type DropdownMenuItemProps,
  DropdownMenuLabel,
  type DropdownMenuLabelProps,
  DropdownMenuRadioGroup,
  type DropdownMenuRadioGroupProps,
  DropdownMenuRadioItem,
  type DropdownMenuRadioItemProps,
  DropdownMenuSeparator,
  type DropdownMenuSeparatorProps,
  DropdownMenuShortcut,
  type DropdownMenuShortcutProps,
  DropdownMenuSub,
  DropdownMenuSubContent,
  type DropdownMenuSubContentProps,
  type DropdownMenuSubProps,
  DropdownMenuSubTrigger,
  type DropdownMenuSubTriggerProps,
} from '../DropdownMenu/DropdownMenu.js'

export type ContextMenuProps = ComponentProps<typeof BaseContextMenu.Root>
export type ContextMenuTriggerProps = ComponentProps<typeof BaseContextMenu.Trigger>
export interface ContextMenuContentProps extends DropdownMenuContentProps {
  /** The name of what the menu belongs to. Small screens show it above the items. */
  title: string
}
export type ContextMenuGroupProps = DropdownMenuGroupProps
export type ContextMenuLabelProps = DropdownMenuLabelProps
export type ContextMenuItemProps = DropdownMenuItemProps
export type ContextMenuCheckboxItemProps = DropdownMenuCheckboxItemProps
export type ContextMenuRadioGroupProps = DropdownMenuRadioGroupProps
export type ContextMenuRadioItemProps = DropdownMenuRadioItemProps
export type ContextMenuSeparatorProps = DropdownMenuSeparatorProps
export type ContextMenuShortcutProps = DropdownMenuShortcutProps
export type ContextMenuSubProps = DropdownMenuSubProps
export type ContextMenuSubTriggerProps = DropdownMenuSubTriggerProps
export type ContextMenuSubContentProps = DropdownMenuSubContentProps

/** Actions for the thing that people right-click, or press and hold. */
export const ContextMenu = (props: ContextMenuProps) => <BaseContextMenu.Root {...props} />

/** What the menu belongs to. It stays marked while the menu is open. */
export const ContextMenuTrigger = ({ className, ...props }: ContextMenuTriggerProps) => (
  <BaseContextMenu.Trigger
    {...props}
    className={withClassName('select-none data-popup-open:bg-primary-subtle', className)}
  />
)

/** The menu, where people clicked. On small screens it is a sheet at the bottom. */
export const ContextMenuContent = ({
  title,
  'aria-label': label = title,
  // Puts the pointer just inside the corner.
  sideOffset = -5,
  alignOffset = 2,
  ...props
}: ContextMenuContentProps) => (
  <DropdownMenuContent
    {...props}
    title={title}
    aria-label={label}
    sideOffset={sideOffset}
    alignOffset={alignOffset}
  />
)

/** Items that belong together. */
export const ContextMenuGroup = (props: ContextMenuGroupProps) => <DropdownMenuGroup {...props} />

/** Names the ContextMenuGroup or ContextMenuRadioGroup that it is in. */
export const ContextMenuLabel = (props: ContextMenuLabelProps) => <DropdownMenuLabel {...props} />

/** One action. `destructive` is for what removes something, and goes last. */
export const ContextMenuItem = (props: ContextMenuItemProps) => <DropdownMenuItem {...props} />

/** Turns something on or off. The menu stays open. */
export const ContextMenuCheckboxItem = (props: ContextMenuCheckboxItemProps) => (
  <DropdownMenuCheckboxItem {...props} />
)

/** Items of which one is chosen. */
export const ContextMenuRadioGroup = (props: ContextMenuRadioGroupProps) => (
  <DropdownMenuRadioGroup {...props} />
)

/** One choice of a ContextMenuRadioGroup. The menu stays open. */
export const ContextMenuRadioItem = (props: ContextMenuRadioItemProps) => (
  <DropdownMenuRadioItem {...props} />
)

/** A line between groups. */
export const ContextMenuSeparator = (props: ContextMenuSeparatorProps) => (
  <DropdownMenuSeparator {...props} />
)

/** The keys that do the same. It only shows them, so your app handles the keys. */
export const ContextMenuShortcut = (props: ContextMenuShortcutProps) => (
  <DropdownMenuShortcut {...props} />
)

/** A menu inside a menu. Holds its trigger and content. */
export const ContextMenuSub = (props: ContextMenuSubProps) => <DropdownMenuSub {...props} />

/** The item that opens the sub-menu. */
export const ContextMenuSubTrigger = (props: ContextMenuSubTriggerProps) => (
  <DropdownMenuSubTrigger {...props} />
)

/** The sub-menu. On small screens it takes the place of its menu, with a way back on top. */
export const ContextMenuSubContent = (props: ContextMenuSubContentProps) => (
  <DropdownMenuSubContent {...props} />
)
