import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible'
import { ChevronDown } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { withClassName } from '../../lib/cn.js'

export type CollapsibleProps = ComponentProps<typeof BaseCollapsible.Root>
export interface CollapsibleTriggerProps extends ComponentProps<typeof BaseCollapsible.Trigger> {
  /** Replaces the arrow at the end. `null` leaves it out. */
  icon?: ReactNode
}
export type CollapsibleContentProps = ComponentProps<typeof BaseCollapsible.Panel>

/** One part of a page that opens and closes. Holds the trigger and the content. */
export const Collapsible = (props: CollapsibleProps) => <BaseCollapsible.Root {...props} />

/** The row that opens and closes the content. */
export const CollapsibleTrigger = ({
  icon = (
    <ChevronDown
      aria-hidden="true"
      className="ms-auto size-4 shrink-0 text-ink-muted transition-transform duration-200 ease-settle group-data-panel-open/collapsible:rotate-180 motion-reduce:transition-none"
    />
  ),
  className,
  children,
  ...props
}: CollapsibleTriggerProps) => (
  <BaseCollapsible.Trigger
    {...props}
    className={withClassName(
      'group/collapsible flex h-10 w-full cursor-pointer items-center gap-2 text-start text-ink text-ui focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 data-disabled:cursor-default data-disabled:opacity-45 max-md:h-12 max-md:font-medium max-md:text-base',
      className,
    )}
  >
    {children}
    {icon}
  </BaseCollapsible.Trigger>
)

/** What opens and closes. Its height slides, unless the reader prefers less motion. */
export const CollapsibleContent = ({ className, ...props }: CollapsibleContentProps) => (
  <BaseCollapsible.Panel
    {...props}
    className={withClassName(
      // The room at the sides keeps focus outlines whole, because the panel cuts off what sticks out.
      '-mx-1 h-(--collapsible-panel-height) overflow-hidden px-1 transition-[height] duration-200 ease-settle data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none',
      className,
    )}
  />
)
