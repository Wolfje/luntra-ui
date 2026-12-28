'use client'

import { Autocomplete as BaseAutocomplete } from '@base-ui/react/autocomplete'
import { type ComponentProps, createContext, type ReactNode, useContext, useState } from 'react'
import { cn, withClassName } from '../../lib/cn.js'
import { optionListClasses } from '../../lib/option-list.js'
import { inputGroupClasses, inputGroupControlClasses } from '../InputGroup/InputGroup.js'

export type AutocompleteProps<ItemValue> = Omit<
  BaseAutocomplete.Root.Props<ItemValue>,
  'defaultValue' | 'value'
> & {
  /** The text at the start. */
  defaultValue?: string
  /** The text, when your app holds it. */
  value?: string
}
export interface AutocompleteInputProps extends ComponentProps<typeof BaseAutocomplete.Input> {
  /** An InputGroupAddon, such as an icon at the start. */
  children?: ReactNode
}
export interface AutocompleteContentProps
  extends ComponentProps<typeof BaseAutocomplete.Popup>,
    Pick<ComponentProps<typeof BaseAutocomplete.Positioner>, 'align' | 'side' | 'sideOffset'> {}
export type AutocompleteListProps = ComponentProps<typeof BaseAutocomplete.List>
export type AutocompleteEmptyProps = ComponentProps<typeof BaseAutocomplete.Empty>
export type AutocompleteStatusProps = ComponentProps<typeof BaseAutocomplete.Status>
export type AutocompleteGroupProps = ComponentProps<typeof BaseAutocomplete.Group>
export type AutocompleteLabelProps = ComponentProps<typeof BaseAutocomplete.GroupLabel>
export type AutocompleteCollectionProps = ComponentProps<typeof BaseAutocomplete.Collection>
export type AutocompleteItemProps = ComponentProps<typeof BaseAutocomplete.Item>
export interface AutocompleteMatchProps {
  /** The text of the suggestion. */
  children: string
}

/** What people typed. The input can show the suggestion that is highlighted instead. */
const QueryContext = createContext('')

/** A text field with suggestions. The text is the value, also when it isn't in the list. */
export const Autocomplete = <ItemValue,>({
  mode = 'both',
  onValueChange,
  ...props
}: AutocompleteProps<ItemValue>) => {
  const [typed, setTyped] = useState(props.defaultValue ?? '')

  return (
    <QueryContext value={(props.value ?? typed).trim()}>
      <BaseAutocomplete.Root
        // Base UI has one type for a flat list and one for groups. Both are fine here.
        {...(props as BaseAutocomplete.Root.Props<ItemValue> & { items?: readonly ItemValue[] })}
        mode={mode}
        onValueChange={(value, details) => {
          onValueChange?.(value, details)
          if (!details.isCanceled) setTyped(value)
        }}
      />
    </QueryContext>
  )
}

/** The input. Inside a Field, the label, help text and error are linked to it. */
export const AutocompleteInput = ({ className, children, ...props }: AutocompleteInputProps) => (
  <BaseAutocomplete.InputGroup className={cn(inputGroupClasses)}>
    <BaseAutocomplete.Input
      {...props}
      className={withClassName(inputGroupControlClasses, className)}
    />
    {children}
  </BaseAutocomplete.InputGroup>
)

/** The panel with suggestions. It opens under the field, as wide as the field. */
export const AutocompleteContent = ({
  align = 'start',
  side = 'bottom',
  sideOffset = 6,
  className,
  ...props
}: AutocompleteContentProps) => (
  <BaseAutocomplete.Portal>
    <BaseAutocomplete.Positioner
      align={align}
      side={side}
      sideOffset={sideOffset}
      className={cn(optionListClasses.positioner, 'data-empty:hidden')}
    >
      <BaseAutocomplete.Popup
        {...props}
        className={withClassName(`${optionListClasses.popup} w-(--anchor-width)`, className)}
      />
    </BaseAutocomplete.Positioner>
  </BaseAutocomplete.Portal>
)

/** The suggestions. Its child is a function that draws one item or group of `items`. */
export const AutocompleteList = ({ className, ...props }: AutocompleteListProps) => (
  <BaseAutocomplete.List {...props} className={withClassName(optionListClasses.list, className)} />
)

/** Suggestions that belong together, named by an AutocompleteLabel. */
export const AutocompleteGroup = (props: AutocompleteGroupProps) => (
  <BaseAutocomplete.Group {...props} />
)

/** The name of an AutocompleteGroup. */
export const AutocompleteLabel = ({ className, ...props }: AutocompleteLabelProps) => (
  <BaseAutocomplete.GroupLabel
    {...props}
    className={withClassName(optionListClasses.label, className)}
  />
)

/** The suggestions of a group that match. Its child is a function that draws one item. */
export const AutocompleteCollection = (props: AutocompleteCollectionProps) => (
  <BaseAutocomplete.Collection {...props} />
)

/** One suggestion. If its child is text, the part that matches is marked. */
export const AutocompleteItem = ({ className, children, ...props }: AutocompleteItemProps) => (
  <BaseAutocomplete.Item {...props} className={withClassName(optionListClasses.option, className)}>
    {typeof children === 'string' ? (
      <span className="min-w-0 flex-1 truncate">
        <AutocompleteMatch>{children}</AutocompleteMatch>
      </span>
    ) : (
      children
    )}
  </BaseAutocomplete.Item>
)

/** Text with the part that people typed marked in it, for items that hold more than text. */
export const AutocompleteMatch = ({ children }: AutocompleteMatchProps) => {
  const query = useContext(QueryContext)
  const start = query ? children.toLowerCase().indexOf(query.toLowerCase()) : -1
  if (start < 0) return children

  const end = start + query.length
  return (
    <>
      {children.slice(0, start)}
      <mark className="bg-transparent font-semibold text-primary-ink">
        {children.slice(start, end)}
      </mark>
      {children.slice(end)}
    </>
  )
}

/** Says something about the suggestions, such as that they are loading. */
export const AutocompleteStatus = ({ className, ...props }: AutocompleteStatusProps) => (
  <BaseAutocomplete.Status
    {...props}
    className={withClassName(optionListClasses.empty, className)}
  />
)

/** What people see when nothing matches. Leave it out to show no panel at all. */
export const AutocompleteEmpty = ({ className, ...props }: AutocompleteEmptyProps) => (
  <BaseAutocomplete.Empty
    {...props}
    className={withClassName(optionListClasses.empty, className)}
  />
)
