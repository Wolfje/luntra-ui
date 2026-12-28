'use client'

import { Combobox as BaseCombobox } from '@base-ui/react/combobox'
import { Check, ChevronDown, Plus, Search, X } from 'lucide-react'
import {
  type ComponentProps,
  createContext,
  type KeyboardEvent,
  type ReactNode,
  useContext,
  useRef,
  useState,
} from 'react'
import { cn, withClassName } from '../../lib/cn.js'
import { optionListClasses } from '../../lib/option-list.js'
import { buttonVariants } from '../Button/Button.js'
import { inputGroupClasses, inputGroupControlClasses } from '../InputGroup/InputGroup.js'

export type ComboboxProps<
  Value,
  Multiple extends boolean | undefined = false,
  Item = Value,
> = BaseCombobox.Root.Props<Value, Multiple, Item> & {
  /**
   * Lets people add what they typed when no option has that name. Add it to `items` and to
   * `value` here, and put a ComboboxCreate in the ComboboxContent.
   */
  onCreate?: (text: string) => void
}
export type ComboboxValueProps = ComponentProps<typeof BaseCombobox.Value>
export type ComboboxTriggerProps = ComponentProps<typeof BaseCombobox.Trigger>
export type ComboboxClearProps = ComponentProps<typeof BaseCombobox.Clear>
export interface ComboboxInputProps extends ComponentProps<typeof BaseCombobox.Input> {
  /** Shows a button that empties the field, once there is something in it. */
  showClear?: boolean
  /** Shows a button that opens the list. */
  showTrigger?: boolean
  /** An InputGroupAddon, such as an icon at the start. */
  children?: ReactNode
}
export interface ComboboxChipsProps extends ComponentProps<typeof BaseCombobox.Chips> {
  /** Shows a button that takes all chips away, once there are any. */
  showClear?: boolean
  /** Shows a button that opens the list. */
  showTrigger?: boolean
}
export interface ComboboxChipProps extends ComponentProps<typeof BaseCombobox.Chip> {
  /** The name of the button that takes the chip away. */
  removeLabel?: string
}
export type ComboboxChipsInputProps = ComponentProps<typeof BaseCombobox.Input>
export interface ComboboxContentProps
  extends ComponentProps<typeof BaseCombobox.Popup>,
    Pick<ComponentProps<typeof BaseCombobox.Positioner>, 'align' | 'side' | 'sideOffset'> {}
export type ComboboxSearchProps = ComponentProps<typeof BaseCombobox.Input>
export type ComboboxListProps = ComponentProps<typeof BaseCombobox.List>
export type ComboboxEmptyProps = ComponentProps<typeof BaseCombobox.Empty>
export type ComboboxGroupProps = ComponentProps<typeof BaseCombobox.Group>
export type ComboboxLabelProps = ComponentProps<typeof BaseCombobox.GroupLabel>
export type ComboboxCollectionProps = ComponentProps<typeof BaseCombobox.Collection>
export type ComboboxSeparatorProps = ComponentProps<typeof BaseCombobox.Separator>
export interface ComboboxItemProps extends ComponentProps<typeof BaseCombobox.Item> {
  /** Short extra text at the end, such as `GMT+1`. */
  note?: ReactNode
}
export interface ComboboxCreateProps
  extends Omit<ComponentProps<typeof BaseCombobox.Status>, 'children'> {
  /** What the button says. It gets the text that people typed. */
  children?: (text: string) => ReactNode
}

/** What people typed when it can be added, and what adds it. */
const CreateContext = createContext<{ text: string; create: () => void }>({
  text: '',
  create: () => {},
})

/** The name of each option, to know whether what people typed is new. */
const namesOf = (items: readonly unknown[], nameOf?: (item: never) => string): string[] =>
  items.flatMap((item) => {
    if (typeof item !== 'object' || item === null) return [String(item)]
    if ('items' in item) return namesOf(item.items as unknown[], nameOf)
    if (nameOf) return [nameOf(item as never)]
    return 'label' in item ? [String(item.label)] : []
  })

/** Finds an option by typing. It takes one choice, or several with `multiple`. */
export const Combobox = <Value, Multiple extends boolean | undefined = false, Item = Value>({
  onCreate,
  onInputValueChange,
  ...props
}: ComboboxProps<Value, Multiple, Item>) => {
  const [typed, setTyped] = useState('')
  const ownActions = useRef<BaseCombobox.Root.Actions | null>(null)
  const actionsRef = props.actionsRef ?? ownActions
  // With several choices the input starts empty, so it can be emptied from here after an addition.
  const control = onCreate && props.multiple ? { inputValue: props.inputValue ?? typed } : {}

  const text = typed.trim()
  const items = Array.isArray(props.items) ? props.items : []
  const isNew =
    text !== '' &&
    !namesOf(items, props.itemToStringLabel).some(
      (name) => name.toLowerCase() === text.toLowerCase(),
    )
  const create = () => {
    onCreate?.(text)
    setTyped('')
    actionsRef.current?.close()
  }

  return (
    <CreateContext value={{ text: onCreate && isNew ? text : '', create }}>
      <BaseCombobox.Root
        {...props}
        {...control}
        actionsRef={actionsRef}
        onInputValueChange={(value, details) => {
          onInputValueChange?.(value, details)
          setTyped(details.reason === 'item-press' ? '' : value)
        }}
      />
    </CreateContext>
  )
}

/** The value as text, or as anything else through a function. */
export const ComboboxValue = (props: ComboboxValueProps) => <BaseCombobox.Value {...props} />

/** A button that opens the list. Pass your own Button to `render`, and name it with a FieldLabel or `aria-label`. */
export const ComboboxTrigger = (props: ComboboxTriggerProps) => <BaseCombobox.Trigger {...props} />

/** A button that takes every choice away. Pass your own Button to `render`. */
export const ComboboxClear = (props: ComboboxClearProps) => <BaseCombobox.Clear {...props} />

const toolClasses = cn(
  buttonVariants({ variant: 'ghost', size: 'icon' }),
  'size-7.5 rounded-tag text-ink-muted hover:text-ink max-md:size-9.5',
)

const Tools = ({ showClear, showTrigger }: { showClear: boolean; showTrigger: boolean }) => (
  <div className="order-last flex shrink-0 items-center gap-0.5 self-start p-1 pl-0 empty:hidden">
    {showClear && (
      <BaseCombobox.Clear aria-label="Clear" className={toolClasses}>
        <X aria-hidden="true" />
      </BaseCombobox.Clear>
    )}
    {showTrigger && (
      // In a Field it would take the name of the field, which the input already has.
      <BaseCombobox.Trigger
        aria-label="Show options"
        aria-labelledby={undefined}
        className={toolClasses}
      >
        <ChevronDown aria-hidden="true" />
      </BaseCombobox.Trigger>
    )}
  </div>
)

/** Enter adds what people typed, unless an option is highlighted. */
const useCreateOnEnter = (onKeyDown?: ComboboxInputProps['onKeyDown']) => {
  const { text, create } = useContext(CreateContext)
  return (
    event: KeyboardEvent<HTMLInputElement> & Parameters<NonNullable<typeof onKeyDown>>[0],
  ) => {
    onKeyDown?.(event)
    const isPicking = event.currentTarget.hasAttribute('aria-activedescendant')
    if (event.key !== 'Enter' || event.nativeEvent.isComposing || !text || isPicking) return
    event.preventDefault()
    event.preventBaseUIHandler()
    create()
  }
}

/** The field for one choice. */
export const ComboboxInput = ({
  showClear = true,
  showTrigger = true,
  onKeyDown,
  className,
  children,
  ...props
}: ComboboxInputProps) => (
  <BaseCombobox.InputGroup className={cn(inputGroupClasses)}>
    <BaseCombobox.Input
      {...props}
      onKeyDown={useCreateOnEnter(onKeyDown)}
      className={withClassName(inputGroupControlClasses, className)}
    />
    {children}
    <Tools showClear={showClear} showTrigger={showTrigger} />
  </BaseCombobox.InputGroup>
)

/** The field for several choices. It holds the chips and a ComboboxChipsInput. */
export const ComboboxChips = ({
  showClear = true,
  showTrigger = true,
  className,
  ...props
}: ComboboxChipsProps) => (
  <BaseCombobox.InputGroup className={cn(inputGroupClasses, 'flex-nowrap')}>
    <BaseCombobox.Chips
      {...props}
      className={withClassName(
        'flex min-w-0 flex-1 flex-wrap items-center gap-1 p-1 pr-0.5',
        className,
      )}
    />
    <Tools showClear={showClear} showTrigger={showTrigger} />
  </BaseCombobox.InputGroup>
)

/** One choice, with a button to take it away. */
export const ComboboxChip = ({ removeLabel, className, children, ...props }: ComboboxChipProps) => (
  <BaseCombobox.Chip
    {...props}
    className={withClassName(
      'inline-flex h-7 max-w-full cursor-default items-center rounded-tag bg-primary-subtle pl-2 font-medium text-caption text-primary-ink ring-1 ring-current/25 ring-inset focus-visible:outline-2 focus-visible:outline-focus max-md:h-9 max-md:text-ui',
      className,
    )}
  >
    <span className="truncate">{children}</span>
    <BaseCombobox.ChipRemove
      aria-label={removeLabel ?? (typeof children === 'string' ? `Remove ${children}` : 'Remove')}
      className="grid h-full w-7 shrink-0 cursor-pointer place-items-center rounded-tag hover:bg-hover focus-visible:outline-2 focus-visible:outline-focus max-md:w-9"
    >
      <X aria-hidden="true" className="size-3.5" />
    </BaseCombobox.ChipRemove>
  </BaseCombobox.Chip>
)

/** The input after the chips. Backspace in an empty input goes back to the last chip. */
export const ComboboxChipsInput = ({ onKeyDown, className, ...props }: ComboboxChipsInputProps) => (
  <BaseCombobox.Input
    {...props}
    onKeyDown={useCreateOnEnter(onKeyDown)}
    className={withClassName(
      cn(inputGroupControlClasses, 'h-7.5 min-w-28 px-2 max-md:h-9.5'),
      className,
    )}
  />
)

/** The panel. It opens under the field, as wide as the field. */
export const ComboboxContent = ({
  align = 'start',
  side = 'bottom',
  sideOffset = 6,
  className,
  ...props
}: ComboboxContentProps) => (
  <BaseCombobox.Portal>
    <BaseCombobox.Positioner
      align={align}
      side={side}
      sideOffset={sideOffset}
      className={optionListClasses.positioner}
    >
      <BaseCombobox.Popup
        {...props}
        className={withClassName(`${optionListClasses.popup} min-w-(--anchor-width)`, className)}
      />
    </BaseCombobox.Positioner>
  </BaseCombobox.Portal>
)

/** The input at the top of the panel, for a Combobox that opens from a ComboboxTrigger. */
export const ComboboxSearch = ({ onKeyDown, className, ...props }: ComboboxSearchProps) => (
  <div className="flex items-center border-line border-b p-1.5 pl-3.5">
    <Search aria-hidden="true" className="size-4 shrink-0 text-ink-muted" />
    <BaseCombobox.Input
      {...props}
      onKeyDown={useCreateOnEnter(onKeyDown)}
      className={withClassName(cn(inputGroupControlClasses, 'h-7.5 px-2 max-md:h-9.5'), className)}
    />
  </div>
)

/** The options. Its child is a function that draws one item or group of `items`. */
export const ComboboxList = ({ className, ...props }: ComboboxListProps) => (
  <BaseCombobox.List {...props} className={withClassName(optionListClasses.list, className)} />
)

/** What people see when nothing matches. */
export const ComboboxEmpty = ({
  className,
  children = 'Nothing matches. Try another word.',
  ...props
}: ComboboxEmptyProps) => {
  const { text } = useContext(CreateContext)
  return (
    <BaseCombobox.Empty {...props} className={withClassName(optionListClasses.empty, className)}>
      {text ? null : children}
    </BaseCombobox.Empty>
  )
}

/** Adds what people typed. It shows when no option has that name, and needs `onCreate`. */
export const ComboboxCreate = ({
  children = (text) => `Add “${text}”`,
  className,
  ...props
}: ComboboxCreateProps) => {
  const { text, create } = useContext(CreateContext)
  return (
    <BaseCombobox.Status {...props} className={withClassName('p-1.5 empty:p-0', className)}>
      {text && (
        <button
          type="button"
          tabIndex={-1}
          // Focus stays in the input, because this button goes away.
          onMouseDown={(event) => event.preventDefault()}
          onClick={create}
          className={cn(optionListClasses.option, 'w-full text-left hover:bg-hover')}
        >
          <Plus aria-hidden="true" />
          <span className="min-w-0 truncate">{children(text)}</span>
        </button>
      )}
    </BaseCombobox.Status>
  )
}

/** Options that belong together, named by a ComboboxLabel. */
export const ComboboxGroup = (props: ComboboxGroupProps) => <BaseCombobox.Group {...props} />

/** The name of a ComboboxGroup. */
export const ComboboxLabel = ({ className, ...props }: ComboboxLabelProps) => (
  <BaseCombobox.GroupLabel
    {...props}
    className={withClassName(optionListClasses.label, className)}
  />
)

/** The options of a group that match. Its child is a function that draws one item. */
export const ComboboxCollection = (props: ComboboxCollectionProps) => (
  <BaseCombobox.Collection {...props} />
)

/** One option. Put an icon or avatar before its text if that helps people find it. */
export const ComboboxItem = ({ note, className, children, ...props }: ComboboxItemProps) => (
  <BaseCombobox.Item {...props} className={withClassName(optionListClasses.option, className)}>
    <div className="flex min-w-0 flex-1 items-center gap-2.5">{children}</div>
    {note && <div className="truncate font-normal text-caption text-ink-muted">{note}</div>}
    <BaseCombobox.ItemIndicator keepMounted className={optionListClasses.tick}>
      <Check aria-hidden="true" />
    </BaseCombobox.ItemIndicator>
  </BaseCombobox.Item>
)

/** A line between options. */
export const ComboboxSeparator = ({ className, ...props }: ComboboxSeparatorProps) => (
  <BaseCombobox.Separator
    {...props}
    className={withClassName(`h-px ${optionListClasses.separator}`, className)}
  />
)
