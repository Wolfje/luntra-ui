import { ListboxPreview as BaseListbox } from '@base-ui/react/listbox'
import { Check } from 'lucide-react'
import type { ComponentProps } from 'react'
import { cn, withClassName } from '../../lib/cn.js'
import { optionListClasses } from '../../lib/option-list.js'
import { labelClasses } from '../Label/Label.js'

export type ListboxProps<
  Value,
  Multiple extends boolean | 'opt-in' | undefined = false,
> = BaseListbox.Root.Props<Value, Multiple>
export type ListboxLabelProps = ComponentProps<typeof BaseListbox.Label>
export type ListboxListProps = ComponentProps<typeof BaseListbox.List>
export type ListboxGroupProps = ComponentProps<typeof BaseListbox.Group>
export type ListboxGroupLabelProps = ComponentProps<typeof BaseListbox.GroupLabel>
export type ListboxItemProps = ComponentProps<typeof BaseListbox.Item>

/**
 * A list that is always in view, to pick one or several. With one choice, the choice follows the
 * arrow keys. With several, Space picks and Shift picks a row of them.
 *
 * @beta A preview: Base UI can still change the part under it.
 */
export const Listbox = <Value, Multiple extends boolean | 'opt-in' | undefined = false>({
  activateOnFocus,
  ...props
}: ListboxProps<Value, Multiple>) => (
  <BaseListbox.Root {...props} activateOnFocus={activateOnFocus ?? !props.multiple} />
)

/** The visible name of the list. */
export const ListboxLabel = ({ className, ...props }: ListboxLabelProps) => (
  <BaseListbox.Label {...props} className={withClassName(cn(labelClasses, 'mb-1.5'), className)} />
)

/** The box with the options. Set a height with `className` to make it scroll. */
export const ListboxList = ({ className, ...props }: ListboxListProps) => (
  <BaseListbox.List
    {...props}
    className={withClassName(
      'scroll-py-1.5 overflow-y-auto rounded-card border border-line-strong bg-surface p-1.5 text-ink has-focus-visible:outline-2 has-focus-visible:outline-focus has-focus-visible:outline-offset-2 data-disabled:opacity-45',
      className,
    )}
  />
)

/** Options that belong together, named by a ListboxGroupLabel. */
export const ListboxGroup = (props: ListboxGroupProps) => <BaseListbox.Group {...props} />

/** The name of a ListboxGroup. */
export const ListboxGroupLabel = ({ className, ...props }: ListboxGroupLabelProps) => (
  <BaseListbox.GroupLabel
    {...props}
    className={withClassName(optionListClasses.label, className)}
  />
)

/** One option. */
export const ListboxItem = ({ className, children, ...props }: ListboxItemProps) => (
  <BaseListbox.Item
    {...props}
    className={withClassName(
      cn(
        optionListClasses.option,
        'hover:bg-hover data-selected:bg-primary-subtle data-selected:text-primary-ink',
      ),
      className,
    )}
  >
    {children}
    <BaseListbox.ItemIndicator keepMounted className={optionListClasses.tick}>
      <Check aria-hidden="true" />
    </BaseListbox.ItemIndicator>
  </BaseListbox.Item>
)
