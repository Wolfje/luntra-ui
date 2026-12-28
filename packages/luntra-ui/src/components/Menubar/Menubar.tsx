import { Menu as BaseMenu } from '@base-ui/react/menu'
import { Menubar as BaseMenubar } from '@base-ui/react/menubar'
import type { ComponentProps } from 'react'
import { withClassName } from '../../lib/cn.js'
import {
  DropdownMenu,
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
  type DropdownMenuProps,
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

export type MenubarProps = ComponentProps<typeof BaseMenubar>
export type MenubarMenuProps = DropdownMenuProps
export type MenubarTriggerProps = ComponentProps<typeof BaseMenu.Trigger>
export type MenubarContentProps = DropdownMenuContentProps
export type MenubarGroupProps = DropdownMenuGroupProps
export type MenubarLabelProps = DropdownMenuLabelProps
export type MenubarItemProps = DropdownMenuItemProps
export type MenubarCheckboxItemProps = DropdownMenuCheckboxItemProps
export type MenubarRadioGroupProps = DropdownMenuRadioGroupProps
export type MenubarRadioItemProps = DropdownMenuRadioItemProps
export type MenubarSeparatorProps = DropdownMenuSeparatorProps
export type MenubarShortcutProps = DropdownMenuShortcutProps
export type MenubarSubProps = DropdownMenuSubProps
export type MenubarSubTriggerProps = DropdownMenuSubTriggerProps
export type MenubarSubContentProps = DropdownMenuSubContentProps

/** All commands of an app, in a bar of menus. */
export const Menubar = ({ className, ...props }: MenubarProps) => (
  <BaseMenubar
    {...props}
    className={withClassName(
      'inline-flex max-w-full items-center gap-0.5 rounded-control border border-line bg-surface p-1 max-md:flex',
      className,
    )}
  />
)

/** One menu of the bar. Holds its trigger and content. */
export const MenubarMenu = (props: MenubarMenuProps) => <DropdownMenu {...props} />

/** Opens the menu. Once one menu is open, pointing at the next opens that one. */
export const MenubarTrigger = ({ className, ...props }: MenubarTriggerProps) => (
  <BaseMenu.Trigger
    {...props}
    className={withClassName(
      'h-8 cursor-pointer rounded-tag px-3 text-ink text-ui hover:bg-hover focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 data-popup-open:bg-hover data-disabled:pointer-events-none data-disabled:opacity-45 max-md:h-11 max-md:flex-1 max-md:font-medium max-md:text-base',
      className,
    )}
  />
)

/** The menu. On small screens it is a sheet at the bottom. */
export const MenubarContent = (props: MenubarContentProps) => <DropdownMenuContent {...props} />

/** Items that belong together. */
export const MenubarGroup = (props: MenubarGroupProps) => <DropdownMenuGroup {...props} />

/** Names the MenubarGroup or MenubarRadioGroup that it is in. */
export const MenubarLabel = (props: MenubarLabelProps) => <DropdownMenuLabel {...props} />

/** One action. `destructive` is for what removes something, and goes last. */
export const MenubarItem = (props: MenubarItemProps) => <DropdownMenuItem {...props} />

/** Turns something on or off. The menu stays open. */
export const MenubarCheckboxItem = (props: MenubarCheckboxItemProps) => (
  <DropdownMenuCheckboxItem {...props} />
)

/** Items of which one is chosen. */
export const MenubarRadioGroup = (props: MenubarRadioGroupProps) => (
  <DropdownMenuRadioGroup {...props} />
)

/** One choice of a MenubarRadioGroup. The menu stays open. */
export const MenubarRadioItem = (props: MenubarRadioItemProps) => (
  <DropdownMenuRadioItem {...props} />
)

/** A line between groups. */
export const MenubarSeparator = (props: MenubarSeparatorProps) => (
  <DropdownMenuSeparator {...props} />
)

/** The keys that do the same. It only shows them, so your app handles the keys. */
export const MenubarShortcut = (props: MenubarShortcutProps) => <DropdownMenuShortcut {...props} />

/** A menu inside a menu. Holds its trigger and content. */
export const MenubarSub = (props: MenubarSubProps) => <DropdownMenuSub {...props} />

/** The item that opens the sub-menu. */
export const MenubarSubTrigger = (props: MenubarSubTriggerProps) => (
  <DropdownMenuSubTrigger {...props} />
)

/** The sub-menu. On small screens it takes the place of its menu, with a way back on top. */
export const MenubarSubContent = (props: MenubarSubContentProps) => (
  <DropdownMenuSubContent {...props} />
)
