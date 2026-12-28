import { Accordion as BaseAccordion } from '@base-ui/react/accordion'
import { ChevronDown } from 'lucide-react'
import type { ComponentProps } from 'react'
import { withClassName } from '../../lib/cn.js'

export type AccordionProps<Value = string> = BaseAccordion.Root.Props<Value>
export type AccordionItemProps = ComponentProps<typeof BaseAccordion.Item>
export interface AccordionTriggerProps extends ComponentProps<typeof BaseAccordion.Trigger> {
  /** The heading level that fits the page around it. It doesn't change the look. */
  level?: 2 | 3 | 4 | 5 | 6
}
export type AccordionContentProps = ComponentProps<typeof BaseAccordion.Panel>

/**
 * Parts of a page that people open when they need them. One at a time, or several with `multiple`.
 * The browser's search on the page finds text in closed parts and opens them.
 */
export const Accordion = <Value = string>({
  hiddenUntilFound = true,
  className,
  ...props
}: AccordionProps<Value>) => (
  <BaseAccordion.Root
    {...props}
    hiddenUntilFound={hiddenUntilFound}
    className={withClassName('border-line border-t', className)}
  />
)

/** One part. Give it a `value` to open it from the start or from code. */
export const AccordionItem = ({ className, ...props }: AccordionItemProps) => (
  <BaseAccordion.Item {...props} className={withClassName('border-line border-b', className)} />
)

/** The heading that opens and closes the part. */
export const AccordionTrigger = ({
  level = 3,
  className,
  children,
  ...props
}: AccordionTriggerProps) => {
  const Heading = `h${level}` as const
  return (
    <BaseAccordion.Header render={<Heading />}>
      <BaseAccordion.Trigger
        {...props}
        className={withClassName(
          'group/accordion flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-tag py-2 text-start text-ink text-ui focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 data-disabled:cursor-default data-disabled:opacity-45 max-md:min-h-14 max-md:font-medium max-md:text-base',
          className,
        )}
      >
        {children}
        <ChevronDown
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform duration-200 ease-settle group-data-panel-open/accordion:rotate-180 motion-reduce:transition-none"
        />
      </BaseAccordion.Trigger>
    </BaseAccordion.Header>
  )
}

/** What opens and closes. Its height slides, unless the reader prefers less motion. */
export const AccordionContent = ({ className, children, ...props }: AccordionContentProps) => (
  <BaseAccordion.Panel
    {...props}
    className={withClassName(
      // The room at the sides keeps focus outlines whole, because the panel cuts off what sticks out.
      '-mx-1 h-(--accordion-panel-height) overflow-hidden px-1 font-normal text-ink-muted text-ui transition-[height] duration-200 ease-settle data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none',
      className,
    )}
  >
    <div className="pt-0.5 pb-4">{children}</div>
  </BaseAccordion.Panel>
)
