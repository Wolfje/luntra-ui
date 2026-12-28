import { Select as BaseSelect } from '@base-ui/react/select'
import { Check, ChevronDown } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { withClassName } from '../../lib/cn.js'
import { optionListClasses } from '../../lib/option-list.js'

export type SelectProps<
  Value,
  Multiple extends boolean | undefined = false,
> = BaseSelect.Root.Props<Value, Multiple>
export type SelectTriggerProps = ComponentProps<typeof BaseSelect.Trigger>
export type SelectValueProps = ComponentProps<typeof BaseSelect.Value>
export interface SelectContentProps
  extends ComponentProps<typeof BaseSelect.Popup>,
    Pick<ComponentProps<typeof BaseSelect.Positioner>, 'align' | 'side' | 'sideOffset'> {}
export type SelectGroupProps = ComponentProps<typeof BaseSelect.Group>
export type SelectLabelProps = ComponentProps<typeof BaseSelect.GroupLabel>
export interface SelectItemProps extends ComponentProps<typeof BaseSelect.Item> {
  /** A line under the option that explains it. */
  description?: ReactNode
}
export type SelectSeparatorProps = ComponentProps<typeof BaseSelect.Separator>

/** Holds the choice. Give it `items`, so that the field shows the label of a value. */
export const Select = <Value, Multiple extends boolean | undefined = false>(
  props: SelectProps<Value, Multiple>,
) => <BaseSelect.Root {...props} />

/** The field that opens the list. */
export const SelectTrigger = ({ className, children, ...props }: SelectTriggerProps) => (
  <BaseSelect.Trigger
    {...props}
    className={withClassName(
      'flex h-10 w-full min-w-0 cursor-pointer items-center gap-2 rounded-control border border-line-strong bg-surface px-3 text-left font-normal text-ink text-ui focus-visible:outline-2 focus-visible:outline-focus aria-invalid:border-danger data-disabled:cursor-default data-disabled:border-line data-disabled:bg-sunken data-disabled:text-ink-muted data-placeholder:text-ink-muted max-md:h-12 max-md:text-base',
      className,
    )}
  >
    {children}
    <BaseSelect.Icon className="ml-auto shrink-0">
      <ChevronDown aria-hidden="true" className="size-4" />
    </BaseSelect.Icon>
  </BaseSelect.Trigger>
)

/** The chosen label, or the `placeholder` while nothing is chosen. */
export const SelectValue = ({ className, ...props }: SelectValueProps) => (
  <BaseSelect.Value
    {...props}
    className={withClassName(
      "flex min-w-0 items-center gap-2 truncate [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
      className,
    )}
  />
)

/** The list. It opens under the field, as wide as the field. */
export const SelectContent = ({
  align = 'start',
  side = 'bottom',
  sideOffset = 6,
  className,
  children,
  ...props
}: SelectContentProps) => (
  <BaseSelect.Portal>
    <BaseSelect.Positioner
      align={align}
      side={side}
      sideOffset={sideOffset}
      alignItemWithTrigger={false}
      className={optionListClasses.positioner}
    >
      <BaseSelect.Popup
        {...props}
        className={withClassName(`${optionListClasses.popup} min-w-(--anchor-width)`, className)}
      >
        <BaseSelect.List className={optionListClasses.list}>{children}</BaseSelect.List>
      </BaseSelect.Popup>
    </BaseSelect.Positioner>
  </BaseSelect.Portal>
)

/** Options that belong together, named by a SelectLabel. */
export const SelectGroup = (props: SelectGroupProps) => <BaseSelect.Group {...props} />

/** The name of a SelectGroup. */
export const SelectLabel = ({ className, ...props }: SelectLabelProps) => (
  <BaseSelect.GroupLabel {...props} className={withClassName(optionListClasses.label, className)} />
)

/** One option. Put an icon before its text if that helps people tell the options apart. */
export const SelectItem = ({ description, className, children, ...props }: SelectItemProps) => (
  <BaseSelect.Item {...props} className={withClassName(optionListClasses.option, className)}>
    <div className="min-w-0 flex-1">
      <BaseSelect.ItemText className="flex items-center gap-2.5">{children}</BaseSelect.ItemText>
      {description && <div className="font-normal text-caption text-ink-muted">{description}</div>}
    </div>
    <BaseSelect.ItemIndicator keepMounted className={optionListClasses.tick}>
      <Check aria-hidden="true" />
    </BaseSelect.ItemIndicator>
  </BaseSelect.Item>
)

/** A line between options. */
export const SelectSeparator = ({ className, ...props }: SelectSeparatorProps) => (
  <BaseSelect.Separator
    {...props}
    className={withClassName(`h-px ${optionListClasses.separator}`, className)}
  />
)
