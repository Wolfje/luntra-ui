'use client'

import { Button as BaseButton } from '@base-ui/react/button'
import { useRender } from '@base-ui/react/use-render'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { ComponentProps, ReactElement, ReactNode } from 'react'

export interface PaginationProps extends Omit<ComponentProps<'nav'>, 'children'> {
  /** The page people are on, counted from 1. */
  page: number
  /** How many pages there are. */
  total: number
  /** Runs when someone picks a page. */
  onPageChange?: (page: number) => void
  /** Makes the pages links. Return an `<a>` or your router's link to the given page. */
  renderLink?: (page: number) => ReactElement
  previousLabel?: string
  nextLabel?: string
  /** What small screens show between the two buttons. */
  statusLabel?: (page: number, total: number) => string
}

/** The first and last page, this page and the ones beside it. At either end, three in a row. */
const pagesInView = (page: number, total: number) => {
  const middle = Math.min(Math.max(page, 2), total - 1)
  const isInView = (one: number) => one === 1 || one === total || Math.abs(one - middle) <= 1
  return (
    Array.from({ length: total }, (_, index) => index + 1)
      // Also a page that is missing alone, because a gap would take as much space.
      .filter((one) => isInView(one) || (isInView(one - 1) && isInView(one + 1)))
  )
}

interface PageButtonProps extends Pick<PaginationProps, 'onPageChange' | 'renderLink'> {
  to: number
  isCurrent?: boolean
  disabled?: boolean
  'aria-label'?: string
  children: ReactNode
}

const PageButton = ({
  to,
  isCurrent = false,
  disabled = false,
  onPageChange,
  renderLink,
  ...props
}: PageButtonProps) => {
  const isLink = renderLink !== undefined && !disabled
  return useRender({
    // Still reachable when disabled, so that focus isn't lost on the first and last page.
    render: isLink ? renderLink(to) : <BaseButton disabled={disabled} focusableWhenDisabled />,
    props: {
      ...props,
      'aria-current': isCurrent ? 'page' : undefined,
      onClick: () => onPageChange?.(to),
      className:
        'grid size-9 cursor-pointer place-items-center rounded-control text-ink text-ui tabular-nums hover:bg-hover focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 aria-[current=page]:bg-primary aria-[current=page]:text-on-primary data-disabled:pointer-events-none data-disabled:opacity-40 max-md:size-11 [&_svg]:size-4',
    },
  })
}

/** The pages of a long list. On small screens it is "Page 2 of 9" between two buttons. */
export const Pagination = ({
  page,
  total,
  onPageChange,
  renderLink,
  previousLabel = 'Previous',
  nextLabel = 'Next',
  statusLabel = (page, total) => `Page ${page} of ${total}`,
  'aria-label': label = 'Pagination',
  className,
  ...props
}: PaginationProps) => {
  const pages = pagesInView(page, total)
  const actions = { onPageChange, renderLink }
  return (
    <nav {...props} aria-label={label} className={className}>
      <ul className="flex items-center gap-1 max-md:justify-between">
        <li>
          <PageButton {...actions} to={page - 1} disabled={page <= 1} aria-label={previousLabel}>
            <ChevronLeft aria-hidden="true" />
          </PageButton>
        </li>
        {pages.map((one, index) => {
          const hasGap = index > 0 && one - (pages[index - 1] ?? 0) > 1
          return [
            hasGap && (
              <li
                key={`gap-${one}`}
                aria-hidden="true"
                className="px-1 text-ink-muted max-md:hidden"
              >
                …
              </li>
            ),
            <li key={one} className="max-md:hidden">
              <PageButton {...actions} to={one} isCurrent={one === page}>
                {one}
              </PageButton>
            </li>,
          ]
        })}
        <li aria-live="polite" className="text-ui md:hidden">
          {statusLabel(page, total)}
        </li>
        <li>
          <PageButton {...actions} to={page + 1} disabled={page >= total} aria-label={nextLabel}>
            <ChevronRight aria-hidden="true" />
          </PageButton>
        </li>
      </ul>
    </nav>
  )
}
