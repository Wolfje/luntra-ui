// biome-ignore-all lint/a11y/noRedundantRoles: other `display` values on small screens take the roles away
// biome-ignore-all lint/a11y/useSemanticElements: the same
'use client'

import { type ComponentProps, useEffect, useRef, useState } from 'react'
import { cn } from '../../lib/cn.js'

export interface TableProps extends ComponentProps<'table'> {
  /** On small screens, `stack` turns each row into a two-line item and `scroll` moves sideways. */
  mobile?: 'stack' | 'scroll'
  /** Gives every second row a light background. */
  striped?: boolean
}
export type TableHeaderProps = ComponentProps<'thead'>
export type TableBodyProps = ComponentProps<'tbody'>
export type TableFooterProps = ComponentProps<'tfoot'>
export interface TableRowProps extends ComponentProps<'tr'> {
  /** Marks the row by colour and for screen readers. */
  selected?: boolean
}
export interface TableHeadProps extends ComponentProps<'th'> {
  /** For numbers and dates: aligns to the right, with digits of the same width. */
  numeric?: boolean
}
export interface TableCellProps extends ComponentProps<'td'> {
  /** For numbers and dates: aligns to the right, with digits of the same width. */
  numeric?: boolean
}
export type TableCaptionProps = ComponentProps<'caption'>

/** Rows of the same kind of thing. */
export const Table = ({ mobile = 'stack', striped = false, className, ...props }: TableProps) => {
  const boxRef = useRef<HTMLDivElement>(null)
  const [scrolls, setScrolls] = useState(false)

  useEffect(() => {
    const box = boxRef.current
    if (!box || typeof ResizeObserver === 'undefined') return
    const measure = () => setScrolls(box.scrollWidth > box.clientWidth)
    const observer = new ResizeObserver(measure)
    observer.observe(box)
    if (box.firstElementChild) observer.observe(box.firstElementChild)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={boxRef}
      data-stacked={mobile === 'stack' ? '' : undefined}
      data-striped={striped ? '' : undefined}
      // Reachable with the keyboard, but only when there is something to scroll.
      tabIndex={scrolls ? 0 : undefined}
      className={cn(
        'overflow-x-auto rounded-card border border-line text-ink focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2',
        className,
      )}
    >
      <table
        {...props}
        role="table"
        className="w-full caption-bottom text-left text-ui max-md:in-data-stacked:block"
      />
    </div>
  )
}

/** Holds the row with the names of the columns. */
export const TableHeader = ({ className, ...props }: TableHeaderProps) => (
  <thead {...props} role="rowgroup" className={cn('max-md:in-data-stacked:sr-only', className)} />
)

/** Holds the rows. */
export const TableBody = ({ className, ...props }: TableBodyProps) => (
  <tbody {...props} role="rowgroup" className={cn('max-md:in-data-stacked:block', className)} />
)

/** Holds the totals. */
export const TableFooter = ({ className, ...props }: TableFooterProps) => (
  <tfoot
    {...props}
    role="rowgroup"
    className={cn('bg-sunken *:hover:bg-transparent max-md:in-data-stacked:block', className)}
  />
)

// `:where` keeps it weak, so that hover, selection and a row's own background all win.
const stripeClasses = '[:where([data-striped]>table>tbody>&:nth-child(even))]:bg-stripe'

/** One row. */
export const TableRow = ({ selected, className, ...props }: TableRowProps) => (
  <tr
    {...props}
    role="row"
    aria-selected={selected}
    className={cn(
      stripeClasses,
      'group/row transition-colors hover:bg-hover aria-selected:bg-primary-subtle max-md:in-data-stacked:grid max-md:in-data-stacked:grid-cols-[1fr_auto] max-md:in-data-stacked:items-center max-md:in-data-stacked:gap-x-3 max-md:in-data-stacked:border-line max-md:in-data-stacked:not-first:border-t max-md:in-data-stacked:px-4 max-md:in-data-stacked:py-3',
      className,
    )}
  />
)

const numericClasses = 'whitespace-nowrap text-right tabular-nums'

const cellClasses =
  'h-12 border-line border-t px-4 py-2.5 font-normal max-md:in-data-stacked:h-auto max-md:in-data-stacked:border-0 max-md:in-data-stacked:p-0 max-md:in-data-stacked:even:text-right max-md:in-data-stacked:odd:text-left'

/** Names a column, or a row with `scope="row"`. */
export const TableHead = ({ numeric = false, scope, className, ...props }: TableHeadProps) => {
  const isRow = scope === 'row'
  return (
    <th
      {...props}
      scope={scope}
      role={isRow ? 'rowheader' : 'columnheader'}
      className={cn(
        isRow ? [cellClasses, 'font-medium'] : 'h-10 bg-sunken px-4 font-medium text-ink-muted',
        numeric && numericClasses,
        className,
      )}
    />
  )
}

/** One value. In a stacked row, the cells fill two columns, from left to right. */
export const TableCell = ({ numeric = false, className, ...props }: TableCellProps) => (
  <td {...props} role="cell" className={cn(cellClasses, numeric && numericClasses, className)} />
)

/** Names the table, below it. */
export const TableCaption = ({ className, ...props }: TableCaptionProps) => (
  <caption
    {...props}
    className={cn(
      'border-line border-t px-4 py-3 text-left text-caption text-ink-muted max-md:in-data-stacked:block',
      className,
    )}
  />
)
