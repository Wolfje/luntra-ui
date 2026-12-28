'use client'

import { Menu as BaseMenu } from '@base-ui/react/menu'
import { cva, type VariantProps } from 'class-variance-authority'
import { Check, ChevronLeft, ChevronRight } from 'lucide-react'
import {
  type ComponentProps,
  createContext,
  type RefObject,
  use,
  useMemo,
  useRef,
  useState,
} from 'react'
import { cn, withClassName } from '../../lib/cn.js'
import { useSmallScreen } from '../../lib/use-small-screen.js'
import { Kbd, KbdGroup } from '../Kbd/Kbd.js'
import { Separator, type SeparatorProps } from '../Separator/Separator.js'

export type DropdownMenuProps = ComponentProps<typeof BaseMenu.Root>
export type DropdownMenuTriggerProps = ComponentProps<typeof BaseMenu.Trigger>
export interface DropdownMenuContentProps
  extends ComponentProps<typeof BaseMenu.Popup>,
    Pick<
      ComponentProps<typeof BaseMenu.Positioner>,
      'side' | 'sideOffset' | 'align' | 'alignOffset'
    > {
  /** Shows above the items on small screens, where the menu isn't beside what it belongs to. */
  title?: string
}
export type DropdownMenuGroupProps = ComponentProps<typeof BaseMenu.Group>
export type DropdownMenuLabelProps = ComponentProps<typeof BaseMenu.GroupLabel>
export interface DropdownMenuItemProps
  extends ComponentProps<typeof BaseMenu.Item>,
    VariantProps<typeof itemVariants> {}
export type DropdownMenuCheckboxItemProps = ComponentProps<typeof BaseMenu.CheckboxItem>
export type DropdownMenuRadioGroupProps = ComponentProps<typeof BaseMenu.RadioGroup<string>>
export type DropdownMenuRadioItemProps = ComponentProps<typeof BaseMenu.RadioItem>
export type DropdownMenuSeparatorProps = SeparatorProps
export interface DropdownMenuShortcutProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** The keys, with a space between them: `Ctrl D`. */
  children: string
}
export type DropdownMenuSubProps = ComponentProps<typeof BaseMenu.SubmenuRoot>
export type DropdownMenuSubTriggerProps = ComponentProps<typeof BaseMenu.SubmenuTrigger>
export interface DropdownMenuSubContentProps extends Omit<DropdownMenuContentProps, 'title'> {
  /** What screen readers say before the name of the item that goes back, on small screens. */
  backLabel?: string
}

const itemVariants = cva(
  "flex w-full cursor-pointer select-none items-center gap-2.5 rounded-tag px-2.5 text-left text-ui focus-visible:outline-2 focus-visible:outline-focus focus-visible:-outline-offset-2 data-disabled:pointer-events-none data-highlighted:bg-hover data-popup-open:bg-hover data-disabled:opacity-45 max-md:h-12 max-md:text-base md:h-9 [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
  {
    variants: { variant: { default: '', destructive: 'text-danger' } },
    defaultVariants: { variant: 'default' },
  },
)

/** The icon and the name, which leave the end of the row for a tick or an arrow. */
const contentClasses = 'flex min-w-0 flex-1 items-center gap-2.5'

/** A menu beside its trigger, or a sheet at the bottom of a small screen. */
const MenuPopup = ({
  side,
  sideOffset,
  align,
  alignOffset,
  className,
  children,
  ...props
}: Omit<DropdownMenuContentProps, 'title'>) => (
  <BaseMenu.Positioner
    side={side}
    sideOffset={sideOffset}
    align={align}
    alignOffset={alignOffset}
    // The exclamation marks win from the place that Base UI sets in `style`.
    className="z-50 outline-none max-md:fixed! max-md:inset-x-0! max-md:top-auto! max-md:bottom-0! max-md:w-full! max-md:transform-none!"
  >
    <BaseMenu.Popup
      {...props}
      className={withClassName(
        cn(
          'max-h-(--available-height) w-56 overflow-y-auto overscroll-contain rounded-card bg-overlay p-1.5 text-ink shadow-overlay outline-none transition duration-150 ease-settle data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none',
          'max-md:max-h-[85dvh] max-md:w-full max-md:rounded-dialog max-md:rounded-b-none max-md:p-3 max-md:duration-200 max-md:data-ending-style:translate-y-full max-md:data-starting-style:translate-y-full',
          // There, a sub-menu takes the place of its menu.
          'max-md:has-data-popup-open:invisible',
        ),
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="mx-auto mb-3 block h-1 w-9 rounded-full bg-line-strong md:hidden"
      />
      {children}
    </BaseMenu.Popup>
  </BaseMenu.Positioner>
)

/** Actions behind a button. Holds the trigger and the content. */
export const DropdownMenu = (props: DropdownMenuProps) => <BaseMenu.Root {...props} />

/** Opens the menu. Pass a Button to `render`. */
export const DropdownMenuTrigger = (props: DropdownMenuTriggerProps) => (
  <BaseMenu.Trigger {...props} />
)

/** The menu. On small screens it is a sheet at the bottom. */
export const DropdownMenuContent = ({
  sideOffset = 8,
  align = 'start',
  title,
  children,
  ...props
}: DropdownMenuContentProps) => (
  <BaseMenu.Portal>
    <BaseMenu.Backdrop className="fixed inset-0 z-50 bg-scrim backdrop-blur-scrim transition-opacity duration-200 ease-settle data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none md:hidden" />
    <MenuPopup {...props} sideOffset={sideOffset} align={align}>
      {title && (
        <div
          aria-hidden="true"
          className="truncate px-2.5 pb-2 font-medium text-caption text-ink-muted md:hidden"
        >
          {title}
        </div>
      )}
      {children}
    </MenuPopup>
  </BaseMenu.Portal>
)

/** Items that belong together. */
export const DropdownMenuGroup = (props: DropdownMenuGroupProps) => <BaseMenu.Group {...props} />

/** Names the DropdownMenuGroup or DropdownMenuRadioGroup that it is in. */
export const DropdownMenuLabel = ({ className, ...props }: DropdownMenuLabelProps) => (
  <BaseMenu.GroupLabel
    {...props}
    className={withClassName('px-2.5 pt-2 pb-1 font-medium text-caption text-ink-muted', className)}
  />
)

/** One action. `destructive` is for what removes something, and goes last. */
export const DropdownMenuItem = ({ variant, className, ...props }: DropdownMenuItemProps) => (
  <BaseMenu.Item {...props} className={withClassName(itemVariants({ variant }), className)} />
)

/** Turns something on or off. The menu stays open. */
export const DropdownMenuCheckboxItem = ({
  className,
  children,
  ...props
}: DropdownMenuCheckboxItemProps) => (
  <BaseMenu.CheckboxItem {...props} className={withClassName(itemVariants(), className)}>
    <span className={contentClasses}>{children}</span>
    <BaseMenu.CheckboxItemIndicator keepMounted className="data-unchecked:invisible">
      <Check aria-hidden="true" />
    </BaseMenu.CheckboxItemIndicator>
  </BaseMenu.CheckboxItem>
)

/** Items of which one is chosen. */
export const DropdownMenuRadioGroup = (props: DropdownMenuRadioGroupProps) => (
  <BaseMenu.RadioGroup {...props} />
)

/** One choice of a DropdownMenuRadioGroup. The menu stays open. */
export const DropdownMenuRadioItem = ({
  className,
  children,
  ...props
}: DropdownMenuRadioItemProps) => (
  <BaseMenu.RadioItem {...props} className={withClassName(itemVariants(), className)}>
    <span className={contentClasses}>{children}</span>
    <BaseMenu.RadioItemIndicator keepMounted className="data-unchecked:invisible">
      <Check aria-hidden="true" />
    </BaseMenu.RadioItemIndicator>
  </BaseMenu.RadioItem>
)

/** A line between groups. */
export const DropdownMenuSeparator = ({ className, ...props }: DropdownMenuSeparatorProps) => (
  <Separator {...props} className={withClassName('my-1.5', className)} />
)

/** The keys that do the same. It only shows them, so your app handles the keys. */
export const DropdownMenuShortcut = ({
  className,
  children,
  ...props
}: DropdownMenuShortcutProps) => (
  <KbdGroup {...props} className={cn('ml-auto pl-2 max-md:hidden', className)}>
    {children.split(' ').map((key) => (
      <Kbd key={key} variant="plain">
        {key}
      </Kbd>
    ))}
  </KbdGroup>
)

interface SubParts {
  actionsRef: NonNullable<DropdownMenuSubProps['actionsRef']>
  /** Holds the name of the item that opens the sub-menu. */
  nameRef: RefObject<HTMLSpanElement | null>
}

const SubContext = createContext<SubParts | undefined>(undefined)

const useSub = () => {
  const parts = use(SubContext)
  if (!parts) throw new Error('A sub-menu needs a DropdownMenuSub around its parts.')
  return parts
}

/** A menu inside a menu. Holds its trigger and content. */
export const DropdownMenuSub = (props: DropdownMenuSubProps) => {
  const ownActionsRef = useRef<BaseMenu.Root.Actions>(null)
  const nameRef = useRef<HTMLSpanElement>(null)
  const actionsRef = props.actionsRef ?? ownActionsRef
  const parts = useMemo(() => ({ actionsRef, nameRef }), [actionsRef])
  return (
    <SubContext value={parts}>
      <BaseMenu.SubmenuRoot {...props} actionsRef={actionsRef} />
    </SubContext>
  )
}

/** The item that opens the sub-menu. */
export const DropdownMenuSubTrigger = ({
  className,
  children,
  ...props
}: DropdownMenuSubTriggerProps) => {
  const { nameRef } = useSub()
  return (
    <BaseMenu.SubmenuTrigger {...props} className={withClassName(itemVariants(), className)}>
      <span ref={nameRef} className={contentClasses}>
        {children}
      </span>
      <ChevronRight aria-hidden="true" />
    </BaseMenu.SubmenuTrigger>
  )
}

/** Closes the sub-menu on small screens, where it covers the menu it came from. */
const BackItem = ({ label }: { label: string }) => {
  const { actionsRef, nameRef } = useSub()
  const [name] = useState(() => nameRef.current?.textContent)
  return (
    <DropdownMenuItem
      closeOnClick={false}
      onClick={() => actionsRef.current?.close()}
      className="text-ink-muted"
    >
      <ChevronLeft aria-hidden="true" />
      <span className="sr-only">{label}</span> {name}
    </DropdownMenuItem>
  )
}

/** The sub-menu. On small screens it takes the place of its menu, with a way back on top. */
export const DropdownMenuSubContent = ({
  sideOffset = 4,
  alignOffset = -6,
  backLabel = 'Back from',
  className,
  children,
  ...props
}: DropdownMenuSubContentProps) => {
  const isSmall = useSmallScreen()
  return (
    <BaseMenu.Portal>
      <MenuPopup
        {...props}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        className={withClassName('w-44', className)}
      >
        {isSmall && <BackItem label={backLabel} />}
        {children}
      </MenuPopup>
    </BaseMenu.Portal>
  )
}
