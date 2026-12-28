import {
  columnFacetingFeature,
  columnFilteringFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createFacetedRowModel,
  createFacetedUniqueValues,
  createFilteredRowModel,
  createSortedRowModel,
  globalFilteringFeature,
  type RowData,
  rowSortingFeature,
  tableFeatures,
} from '@tanstack/react-table'
import type { ReactNode } from 'react'

export type DataTableValue = string | number | null | undefined

/** One choice of an `options` filter. */
export interface DataTableOption {
  value: string
  label?: string
  /** How many rows have it. The table counts them itself, unless a server loads the rows. */
  count?: number
}

/** The lowest and highest number that a `range` filter lets through. */
export interface DataTableRange {
  min?: number
  max?: number
}

/** Text for a `text` filter, a list for `options`, two numbers for a `range`. */
export type DataTableFilter = string | string[] | DataTableRange

export type DataTableSortKind = 'text' | 'number' | 'date'

export interface DataTableSort {
  /** The `id` of the column. */
  id: string
  desc: boolean
}

/** What people have asked of the table. It is plain data, so it can go in an address or a request. */
export interface DataTableState {
  search: string
  sort: DataTableSort | null
  /** By the `id` of the column. */
  filters: Record<string, DataTableFilter>
  /** Counted from 1. */
  page: number
  pageSize: number
}

export interface DataTableColumn<Row extends RowData> {
  id: string
  /** Names the column, in its header, its filter and the list of columns. */
  header: string
  /** What the column sorts, searches and filters on. Give dates as `2026-12-28`. */
  value: (row: Row) => DataTableValue
  /** Writes the value for people. A `range` filter uses it too. */
  format?: (value: string | number) => string
  /** What the cell shows, when that is more than text. */
  cell?: (row: Row) => ReactNode
  /** Lets people sort by this column. Text starts at A, numbers and dates at the highest. */
  sort?: DataTableSortKind
  /** Lets people filter by this column. */
  filter?: 'text' | 'options' | 'range'
  /** The choices of an `options` filter. Without them, the table lists the values in its rows. */
  options?: (string | DataTableOption)[]
  /** Shown in the fields of a `range` filter, such as `£`. */
  unit?: string
  /** For numbers and dates: aligns to the right, with digits of the same width. */
  numeric?: boolean
  /** Whether the search field looks in this column. On, unless the column is numeric. */
  searchable?: boolean
}

export const isFilterActive = (filter: DataTableFilter | undefined): filter is DataTableFilter => {
  if (filter === undefined) return false
  if (typeof filter === 'string') return filter.trim() !== ''
  if (Array.isArray(filter)) return filter.length > 0
  return filter.min !== undefined || filter.max !== undefined
}

const contains = (value: unknown, text: string) =>
  String(value ?? '')
    .toLowerCase()
    .includes(text.trim().toLowerCase())

const passes = (value: DataTableValue, filter: DataTableFilter) => {
  if (typeof filter === 'string') return contains(value, filter)
  if (Array.isArray(filter)) return value !== null && filter.includes(String(value))
  const { min = Number.NEGATIVE_INFINITY, max = Number.POSITIVE_INFINITY } = filter
  return typeof value === 'number' && value >= min && value <= max
}

export const features = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  columnFacetingFeature,
  facetedRowModel: createFacetedRowModel(),
  facetedUniqueValues: createFacetedUniqueValues(),
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  columnVisibilityFeature,
})

interface ValueRow {
  getValue: (id: string) => unknown
}

export const filterRow = (row: ValueRow, id: string, filter: DataTableFilter) =>
  passes(row.getValue(id) as DataTableValue, filter)
// Which filters count is decided before they get here.
filterRow.autoRemove = () => false

const compareText = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' }).compare

const sortRows = (first: ValueRow, second: ValueRow, id: string) => {
  const [a, b] = [first.getValue(id), second.getValue(id)]
  return typeof a === 'number' && typeof b === 'number' ? a - b : compareText(String(a), String(b))
}

/** Our columns in the words of TanStack Table. */
export const toTableColumns = <Row extends RowData>(columns: DataTableColumn<Row>[]) => {
  const helper = createColumnHelper<typeof features, Row>()
  return helper.columns(
    columns.map(({ id, value, numeric = false, searchable = !numeric }, index) =>
      helper.accessor((row) => value(row) ?? undefined, {
        id,
        filterFn: filterRow,
        sortFn: sortRows,
        sortUndefined: 'last',
        enableGlobalFilter: searchable,
        // The first column names the row, so it always shows.
        enableHiding: index > 0,
      }),
    ),
  )
}

/** The order people get when they press the name of a column: one way, the other, and none. */
export const nextSort = <Row extends RowData>(
  { id, sort }: DataTableColumn<Row>,
  current: DataTableSort | null,
): DataTableSort | null => {
  const startsDescending = sort !== 'text'
  if (current?.id !== id) return { id, desc: startsDescending }
  return current.desc === startsDescending ? { id, desc: !startsDescending } : null
}
