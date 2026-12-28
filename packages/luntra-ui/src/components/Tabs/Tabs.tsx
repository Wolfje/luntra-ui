import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import type { ComponentProps } from 'react'
import { withClassName } from '../../lib/cn.js'

export type TabsProps = ComponentProps<typeof BaseTabs.Root>
export type TabsListProps = ComponentProps<typeof BaseTabs.List>
export type TabsTriggerProps = ComponentProps<typeof BaseTabs.Tab>
export type TabsContentProps = ComponentProps<typeof BaseTabs.Panel>

/** Splits one page into peers. Holds the list of tabs and the content of each. */
export function Tabs(props: TabsProps) {
  return <BaseTabs.Root {...props} />
}

/** The row of tabs. Give it an `aria-label`. Arrow keys show each tab as they reach it. */
export function TabsList({ className, activateOnFocus = true, ...props }: TabsListProps) {
  return (
    <BaseTabs.List
      {...props}
      activateOnFocus={activateOnFocus}
      className={withClassName('flex gap-5 border-line border-b max-md:overflow-x-auto', className)}
    />
  )
}

/** One tab. Its `value` matches the content it shows. */
export function TabsTrigger({ className, ...props }: TabsTriggerProps) {
  return (
    <BaseTabs.Tab
      {...props}
      className={withClassName(
        'flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 border-transparent border-b-2 text-ink-muted text-ui md:-mb-px hover:text-ink focus-visible:rounded-tag focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus aria-selected:border-primary-edge aria-selected:text-ink data-disabled:pointer-events-none data-disabled:opacity-45 max-md:h-12 max-md:flex-1',
        className,
      )}
    />
  )
}

/** What a tab shows. */
export function TabsContent({ className, ...props }: TabsContentProps) {
  return (
    <BaseTabs.Panel
      {...props}
      className={withClassName(
        'pt-4 focus-visible:rounded-tag focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
        className,
      )}
    />
  )
}
