'use client'

import { type RowData, useTable } from '@tanstack/react-table'
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronsUpDown,
  Columns3,
  Ellipsis,
  ListFilter,
  Search,
  SearchX,
  X,
} from 'lucide-react'
import { type ComponentProps, type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { cn } from '../../lib/cn.js'
import { useSmallScreen } from '../../lib/use-small-screen.js'
import { Badge } from '../Badge/Badge.js'
import { Button } from '../Button/Button.js'
import { Checkbox } from '../Checkbox/Checkbox.js'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '../DropdownMenu/DropdownMenu.js'
import { InputGroup, InputGroupAddon, InputGroupInput } from '../InputGroup/InputGroup.js'
import { NativeSelect, NativeSelectOption } from '../NativeSelect/NativeSelect.js'
import { Pagination } from '../Pagination/Pagination.js'
import { Popover, PopoverContent, PopoverTrigger } from '../Popover/Popover.js'
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../Sheet/Sheet.js'
import { Skeleton } from '../Skeleton/Skeleton.js'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../Table/Table.js'
import {
  type DataTableColumn,
  type DataTableFilter,
  type DataTableOption,
  type DataTableSortKind,
  type DataTableState,
  features,
  filterRow,
  isFilterActive,
  nextSort,
  toTableColumns,
} from './DataTableColumns.js'
import { DataTableFilterField, type DataTableFilterLabels } from './DataTableFilters.js'

export interface DataTableLabels extends DataTableFilterLabels {
  /** The name and the placeholder of the search field. */
  search: string
  columns: string
  /** The button and the sheet with the filters, on small screens. */
  filter: string
  /** The button and the sheet with the orders, on small screens. */
  sort: string
  /** An order from A, the lowest or the oldest, and the other way around. */
  ascending: (column: string, sort: DataTableSortKind) => string
  descending: (column: string, sort: DataTableSortKind) => string
  unsorted: string
  /** The button that closes the sheet with the filters. */
  showResults: (count: number) => string
  clear: string
  clearAll: string
  removeFilter: (column: string) => string
  containing: (text: string) => string
  between: (min: string, max: string) => string
  from: (min: string) => string
  upTo: (max: string) => string
  selected: (count: number) => string
  selectAll: (count: number) => string
  selectPage: string
  selectRow: (row: string) => string
  clearSelection: string
  actions: string
  rowActions: (row: string) => string
  range: (from: number, to: number, total: number) => string
  noResults: string
  noMatches: string
  clearFilters: string
  empty: string
  loading: string
  rowsPerPage: string
  /** Names the buttons for the pages, with the name of the table. */
  pages: (table: string) => string
}

const englishLabels: DataTableLabels = {
  search: 'Search',
  columns: 'Columns',
  filter: 'Filter',
  sort: 'Sort',
  ascending: (column, sort) =>
    `${column}, ${{ text: 'A to Z', number: 'lowest first', date: 'oldest first' }[sort]}`,
  descending: (column, sort) =>
    `${column}, ${{ text: 'Z to A', number: 'highest first', date: 'newest first' }[sort]}`,
  unsorted: 'No order',
  showResults: (count) => (count === 1 ? 'Show 1 result' : `Show ${count} results`),
  clear: 'Clear',
  clearAll: 'Clear all',
  removeFilter: (column) => `Remove ${column.toLowerCase()} filter`,
  contains: (column) => `${column} contains`,
  containing: (text) => `contains “${text}”`,
  filterBy: (column) => `Filter by ${column.toLowerCase()}`,
  lowest: (column) => `Lowest ${column.toLowerCase()}`,
  highest: (column) => `Highest ${column.toLowerCase()}`,
  min: 'Min',
  max: 'Max',
  between: (min, max) => `${min} to ${max}`,
  from: (min) => `from ${min}`,
  upTo: (max) => `up to ${max}`,
  selected: (count) => `${count} selected`,
  selectAll: (count) => `Select all ${count}`,
  selectPage: 'Select all rows on this page',
  selectRow: (row) => `Select ${row}`,
  clearSelection: 'Clear selection',
  actions: 'Actions',
  rowActions: (row) => `Actions for ${row}`,
  range: (from, to, total) => `${from} to ${to} of ${total}`,
  noResults: '0 results',
  noMatches: 'Nothing matches these filters',
  clearFilters: 'Clear filters',
  empty: 'Nothing here yet',
  loading: 'Loading',
  rowsPerPage: 'Rows per page',
  pages: (table) => `${table} pages`,
}

const firstState: DataTableState = { search: '', sort: null, filters: {}, page: 1, pageSize: 10 }

export interface DataTableProps<Row extends RowData>
  extends Omit<ComponentProps<'div'>, 'children' | 'aria-label'> {
  /** Names the table for screen readers. */
  'aria-label': string
  /** The first one names the row. People can't hide it, and it heads the card on small screens. */
  columns: DataTableColumn<Row>[]
  /** Every row, or with `rowCount` only the rows of this page. */
  rows: Row[]
  /** What sets a row apart from the others. */
  getRowId: (row: Row) => string
  /**
   * How many rows match, on every page together. With it, the table no longer sorts, filters or
   * pages by itself: load the rows that `onStateChange` asks for.
   */
  rowCount?: number
  /** The search text, order, filters and page. Pass only the parts you want to control. */
  state?: Partial<DataTableState>
  /** What the table starts with. */
  defaultState?: Partial<DataTableState>
  /** Runs with the whole state when any part of it changes. */
  onStateChange?: (state: DataTableState) => void
  /** Gives every second row a light background. */
  striped?: boolean
  /** Shows that rows are on their way. The rows that are there stay in view. */
  loading?: boolean
  /** Shown when there are no rows at all, without a search or filter. */
  empty?: ReactNode
  /** Adds the search field. */
  search?: boolean
  /** Your own buttons at the end of the toolbar. */
  toolbar?: ReactNode
  /** Adds a checkbox to each row. */
  selectable?: boolean
  /** The ids of the selected rows. */
  selected?: string[]
  defaultSelected?: string[]
  onSelectedChange?: (selected: string[]) => void
  /** Buttons for the selected rows. They get the ids. */
  selectionActions?: (selected: string[]) => ReactNode
  /** The DropdownMenuItems of the menu at the end of a row. */
  rowActions?: (row: Row) => ReactNode
  /** Adds the menu that hides and shows columns. */
  canHideColumns?: boolean
  /** The ids of the hidden columns. */
  hiddenColumns?: string[]
  defaultHiddenColumns?: string[]
  onHiddenColumnsChange?: (hiddenColumns: string[]) => void
  /** The choices for how many rows a page has. */
  pageSizes?: number[]
  /** Its words in another language, or in the words of your app. */
  labels?: Partial<DataTableLabels>
}

/** A value of your own, or one that the table keeps. */
const useOwnState = <Value,>(
  value: Value | undefined,
  first: Value,
  onChange: ((value: Value) => void) | undefined,
) => {
  const [own, setOwn] = useState(first)
  const change = (next: Value) => {
    setOwn(next)
    onChange?.(next)
  }
  return [value ?? own, change] as const
}

/** Sends focus to the search field when the button or row that had it is gone. */
const useFocusRescue = () => {
  const rootRef = useRef<HTMLDivElement>(null)
  const hadFocus = useRef(false)
  useEffect(() => {
    if (!hadFocus.current || document.activeElement !== document.body) return
    const root = rootRef.current
    ;(root?.querySelector<HTMLElement>('input[type=search]') ?? root)?.focus()
  })
  return {
    ref: rootRef,
    onFocus: () => {
      hadFocus.current = true
    },
    onBlur: () => {
      hadFocus.current = false
    },
  }
}

const headButtonClasses =
  'cursor-pointer rounded-tag text-ink-muted hover:bg-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 [&_svg]:shrink-0'

/** Rows that people can search, sort, filter and select. On small screens each row is a card. */
export const DataTable = <Row extends RowData>({
  'aria-label': label,
  columns,
  rows,
  getRowId,
  rowCount,
  state: ownState,
  defaultState,
  onStateChange,
  striped = false,
  loading = false,
  empty,
  search: hasSearch = true,
  toolbar,
  selectable = false,
  selected: ownSelected,
  defaultSelected = [],
  onSelectedChange,
  selectionActions,
  rowActions,
  canHideColumns = true,
  hiddenColumns: ownHiddenColumns,
  defaultHiddenColumns = [],
  onHiddenColumnsChange,
  pageSizes = [5, 10, 20],
  labels: ownLabels,
  className,
  ...props
}: DataTableProps<Row>) => {
  const labels = { ...englishLabels, ...ownLabels }
  const isSmall = useSmallScreen()
  const rescue = useFocusRescue()
  const isRemote = rowCount !== undefined

  const [kept, setState] = useOwnState<DataTableState>(
    undefined,
    { ...firstState, ...defaultState },
    onStateChange,
  )
  const state = { ...kept, ...ownState }
  const { search, sort, filters, pageSize } = state
  const change = (part: Partial<DataTableState>) => setState({ ...state, page: 1, ...part })

  const [hiddenColumns, setHiddenColumns] = useOwnState(
    ownHiddenColumns,
    defaultHiddenColumns,
    onHiddenColumnsChange,
  )
  const [selected, setSelected] = useOwnState(ownSelected, defaultSelected, onSelectedChange)

  const tableColumns = useMemo(() => toTableColumns(columns), [columns])
  const activeFilters = columns.filter(({ id }) => isFilterActive(filters[id]))
  const table = useTable({
    features,
    columns: tableColumns,
    data: rows,
    getRowId,
    state: {
      globalFilter: search,
      columnFilters: activeFilters.map(({ id }) => ({ id, value: filters[id] })),
      sorting: sort ? [sort] : [],
      columnVisibility: Object.fromEntries(hiddenColumns.map((id) => [id, false])),
    },
    globalFilterFn: filterRow,
    // Our columns say it themselves. By default it depends on the first row.
    getColumnCanGlobalFilter: () => true,
    manualFiltering: isRemote,
    manualSorting: isRemote,
  })

  const matches = table.getSortedRowModel().rows
  const total = rowCount ?? matches.length
  const pageCount = Math.max(1, Math.ceil(total / pageSize))
  // Rows can disappear while someone is on the last page.
  const page = Math.min(Math.max(1, state.page), pageCount)
  const shown = isRemote ? matches : matches.slice((page - 1) * pageSize, page * pageSize)
  const [titleColumn] = columns
  const visible = columns.filter(
    ({ id }, index) => index === 0 || table.getColumn(id)?.getIsVisible() !== false,
  )
  const title = (row: Row) => String(titleColumn?.value(row) ?? '')

  // A row that the app has taken away can't be selected. A server's other pages are unknown.
  const known = isRemote ? undefined : new Set(rows.map(getRowId))
  const picked = known ? selected.filter((id) => known.has(id)) : selected
  const isPicked = new Set(picked)
  const pick = (ids: string[], isOn: boolean) =>
    setSelected(isOn ? [...new Set([...picked, ...ids])] : picked.filter((id) => !ids.includes(id)))
  const pageIds = shown.map(({ id }) => id)
  const pickedOnPage = pageIds.filter((id) => isPicked.has(id)).length
  const isPicking = selectable && picked.length > 0

  const setFilter = (id: string, filter: DataTableFilter | undefined) => {
    const { [id]: _, ...others } = filters
    change({ filters: isFilterActive(filter) ? { ...others, [id]: filter } : others })
  }
  const clearFilters = () => change({ search: '', filters: {} })

  const optionsOf = ({ id, options }: DataTableColumn<Row>): DataTableOption[] => {
    const counts = isRemote ? undefined : table.getColumn(id)?.getFacetedUniqueValues()
    const list = options?.map((option) => (typeof option === 'string' ? { value: option } : option))
    // Every value in the rows, so that a choice doesn't go away through another filter.
    const values = () =>
      [...new Set(table.getCoreRowModel().rows.map((row) => row.getValue(id)))]
        .filter((value) => value !== undefined && value !== '')
        .map((value) => ({ value: String(value) }))
        .sort((a, b) => a.value.localeCompare(b.value))
    return (list ?? values()).map((option) => ({
      ...option,
      ...(counts && { count: counts.get(option.value) ?? 0 }),
    }))
  }

  const filterField = (column: DataTableColumn<Row>) => (
    <DataTableFilterField
      key={column.id}
      column={column}
      options={column.filter === 'options' ? optionsOf(column) : []}
      value={filters[column.id]}
      onChange={(filter) => setFilter(column.id, filter)}
      labels={labels}
    />
  )

  /** The filter in words, for its chip. */
  const describe = ({ id, format = String, options = [] }: DataTableColumn<Row>) => {
    const filter = filters[id]
    if (filter === undefined) return ''
    if (typeof filter === 'string') return labels.containing(filter.trim())
    if (Array.isArray(filter)) {
      const labelOf = (value: string) => {
        const option = options.find((one) => typeof one === 'object' && one.value === value)
        return typeof option === 'object' ? (option.label ?? value) : value
      }
      return filter.map(labelOf).join(', ')
    }
    const { min, max } = filter
    if (max === undefined) return labels.from(format(min ?? 0))
    return min === undefined ? labels.upTo(format(max)) : labels.between(format(min), format(max))
  }

  const sortable = columns.filter(({ sort }) => sort)
  const filterable = columns.filter(({ filter }) => filter)

  const toolbarRow = (
    <div className="flex min-h-10 flex-wrap items-center gap-2 max-md:min-h-12">
      {hasSearch && (
        <InputGroup className="w-64 max-md:w-full">
          <InputGroupAddon>
            <Search aria-hidden="true" />
          </InputGroupAddon>
          <InputGroupInput
            type="search"
            aria-label={labels.search}
            placeholder={labels.search}
            value={search}
            onChange={({ currentTarget }) => change({ search: currentTarget.value })}
          />
        </InputGroup>
      )}
      <span className="flex-1 max-md:hidden" />
      {filterable.length > 0 && (
        <Sheet side="bottom">
          <SheetTrigger render={<Button variant="outline" className="md:hidden max-md:flex-1" />}>
            <ListFilter aria-hidden="true" />
            {labels.filter}
            {activeFilters.length > 0 && <Badge variant="info">{activeFilters.length}</Badge>}
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>{labels.filter}</SheetTitle>
            </SheetHeader>
            <SheetBody className="grid gap-6">{filterable.map(filterField)}</SheetBody>
            <SheetFooter>
              <Button variant="outline" onClick={clearFilters}>
                {labels.clearAll}
              </Button>
              <SheetClose render={<Button />}>{labels.showResults(total)}</SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      )}
      {sortable.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="outline" className="md:hidden max-md:flex-1" />}
          >
            <ArrowUpDown aria-hidden="true" />
            {labels.sort}
          </DropdownMenuTrigger>
          <DropdownMenuContent title={labels.sort}>
            <DropdownMenuRadioGroup
              value={sort ? `${sort.desc ? 'desc' : 'asc'} ${sort.id}` : ''}
              onValueChange={(value) => {
                const [order, ...id] = value.split(' ')
                change({ sort: value ? { id: id.join(' '), desc: order === 'desc' } : null })
              }}
            >
              {sortable.flatMap(({ id, header, sort = 'text' }) => [
                <DropdownMenuRadioItem key={`asc ${id}`} value={`asc ${id}`} closeOnClick>
                  {labels.ascending(header, sort)}
                </DropdownMenuRadioItem>,
                <DropdownMenuRadioItem key={`desc ${id}`} value={`desc ${id}`} closeOnClick>
                  {labels.descending(header, sort)}
                </DropdownMenuRadioItem>,
              ])}
              <DropdownMenuRadioItem value="" closeOnClick>
                {labels.unsorted}
              </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
      {canHideColumns && columns.length > 1 && (
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" className="max-md:hidden" />}>
            <Columns3 aria-hidden="true" />
            {labels.columns}
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {columns.map(({ id, header }, index) => (
              <DropdownMenuCheckboxItem
                key={id}
                disabled={index === 0}
                checked={index === 0 || !hiddenColumns.includes(id)}
                onCheckedChange={(isOn) =>
                  setHiddenColumns(
                    isOn ? hiddenColumns.filter((one) => one !== id) : [...hiddenColumns, id],
                  )
                }
              >
                {header}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
      {toolbar}
    </div>
  )

  const selectionRow = (
    // biome-ignore lint/a11y/useSemanticElements: these are buttons, not fields
    <div
      role="group"
      aria-label={labels.selected(picked.length)}
      className="flex min-h-10 flex-wrap items-center gap-1 rounded-control bg-primary-subtle pr-1 pl-3 text-ink text-ui max-md:min-h-12 max-md:gap-0 max-md:[&_button]:px-2 max-md:[&_button]:text-ui"
    >
      <strong className="font-semibold tabular-nums">{labels.selected(picked.length)}</strong>
      {!isRemote && matches.some(({ id }) => !isPicked.has(id)) && (
        <Button
          variant="ghost"
          size="sm"
          className="text-primary-ink"
          onClick={() =>
            pick(
              matches.map(({ id }) => id),
              true,
            )
          }
        >
          {labels.selectAll(total)}
        </Button>
      )}
      <span className="flex-1" />
      {selectionActions?.(picked)}
      <Button
        variant="ghost"
        size="sm"
        className="w-8 px-0 max-md:w-11 max-md:px-0!"
        aria-label={labels.clearSelection}
        onClick={() => setSelected([])}
      >
        <X aria-hidden="true" />
      </Button>
    </div>
  )

  const chips = activeFilters.length > 0 && (
    <div className="flex flex-wrap items-center gap-2">
      {activeFilters.map((column) => (
        <span
          key={column.id}
          className="inline-flex h-8 min-w-0 items-center rounded-tag bg-primary-subtle pl-2.5 font-medium text-caption text-primary-ink ring-1 ring-current/25 ring-inset max-md:h-11"
        >
          <span className="truncate">
            <span className="font-normal">{column.header}:</span> {describe(column)}
          </span>
          <button
            type="button"
            aria-label={labels.removeFilter(column.header)}
            onClick={() => setFilter(column.id, undefined)}
            className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-tag hover:bg-hover focus-visible:outline-2 focus-visible:outline-focus max-md:size-11"
          >
            <X aria-hidden="true" className="size-3.5" />
          </button>
        </span>
      ))}
      <Button variant="ghost" size="sm" className="text-ink-muted" onClick={clearFilters}>
        {labels.clearAll}
      </Button>
    </div>
  )

  const head = (column: DataTableColumn<Row>) => {
    const { id, header, numeric = false } = column
    const order = sort?.id === id ? (sort.desc ? 'descending' : 'ascending') : 'none'
    const Arrow = { none: ChevronsUpDown, ascending: ArrowUp, descending: ArrowDown }[order]
    // On small screens the header is only for screen readers, so it has nothing to press.
    if (isSmall) {
      return (
        <TableHead key={id} scope="col">
          {header}
        </TableHead>
      )
    }
    return (
      <TableHead
        key={id}
        scope="col"
        numeric={numeric}
        aria-sort={column.sort && order}
        className="px-2"
      >
        <span className={cn('flex items-center gap-0.5', numeric && 'justify-end')}>
          {column.sort ? (
            <button
              type="button"
              data-active={order === 'none' ? undefined : ''}
              onClick={() => change({ sort: nextSort(column, sort) })}
              className={cn(
                headButtonClasses,
                'inline-flex h-8 items-center gap-1.5 whitespace-nowrap px-2 font-medium data-active:font-semibold data-active:text-ink',
              )}
            >
              {header}
              <Arrow aria-hidden="true" className="size-3.5" />
            </button>
          ) : (
            <span className="px-2">{header}</span>
          )}
          {column.filter && (
            <Popover>
              <PopoverTrigger
                aria-label={labels.filterBy(header)}
                data-active={isFilterActive(filters[id]) ? '' : undefined}
                className={cn(
                  headButtonClasses,
                  'inline-grid size-8 place-items-center data-active:bg-primary-subtle data-active:text-primary-ink',
                )}
              >
                <ListFilter aria-hidden="true" className="size-4" />
              </PopoverTrigger>
              <PopoverContent
                sideOffset={4}
                align={numeric ? 'end' : 'start'}
                aria-label={labels.filterBy(header)}
                className="w-60 font-normal"
              >
                {filterField(column)}
                <div className="mt-3 border-line border-t pt-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full"
                    onClick={() => setFilter(id, undefined)}
                  >
                    {labels.clear}
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </span>
      </TableHead>
    )
  }

  /** On small screens, numbers go on the right of the card and the rest on the left, row by row. */
  const place = (column: DataTableColumn<Row>) => {
    if (column === titleColumn) return { gridRow: 1 }
    const isBeside = ({ numeric = false }: DataTableColumn<Row>) =>
      numeric === (column.numeric ?? false)
    return { gridRow: visible.slice(1).filter(isBeside).indexOf(column) + 2 }
  }

  const rowClasses =
    'max-md:in-data-stacked:grid-cols-[auto_1fr_auto_auto] max-md:in-data-stacked:gap-x-0 max-md:in-data-stacked:gap-y-1 max-md:in-data-stacked:py-2.5'
  const cellClasses = ({ numeric = false }: DataTableColumn<Row>) =>
    numeric
      ? 'whitespace-nowrap max-md:in-data-stacked:col-start-3 max-md:in-data-stacked:col-span-2 max-md:in-data-stacked:odd:text-right'
      : 'max-md:in-data-stacked:col-start-2 max-md:in-data-stacked:even:text-left max-md:in-data-stacked:text-ink-muted'
  const titleClasses =
    'max-md:in-data-stacked:col-start-2 max-md:in-data-stacked:col-span-2 max-md:in-data-stacked:text-base max-md:in-data-stacked:even:text-left'

  const content = (column: DataTableColumn<Row>, row: Row) => {
    if (column.cell) return column.cell(row)
    const value = column.value(row)
    return value === null || value === undefined ? null : (column.format ?? String)(value)
  }

  const isFiltered = search.trim() !== '' || activeFilters.length > 0
  const isFirstLoad = loading && rows.length === 0
  const isEmpty = !loading && shown.length === 0
  const from = (page - 1) * pageSize + 1

  return (
    <div
      {...props}
      {...rescue}
      tabIndex={-1}
      className={cn('grid min-w-0 gap-3 text-ink outline-none', className)}
    >
      {isPicking ? selectionRow : toolbarRow}
      {chips}
      {isEmpty && !isFiltered ? (
        (empty ?? (
          <p className="rounded-card border border-line p-10 text-center text-ink-muted text-ui">
            {labels.empty}
          </p>
        ))
      ) : (
        <div className="min-w-0">
          <Table
            aria-label={label}
            striped={striped}
            aria-busy={loading}
            className={cn(isEmpty && 'rounded-b-none border-b-0')}
          >
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                {selectable && (
                  <TableHead className="w-11 pr-0">
                    {isSmall ? (
                      <span className="sr-only">{labels.selectPage}</span>
                    ) : (
                      <Checkbox
                        aria-label={labels.selectPage}
                        className="align-middle"
                        disabled={pageIds.length === 0}
                        checked={pickedOnPage > 0 && pickedOnPage === pageIds.length}
                        indeterminate={pickedOnPage > 0 && pickedOnPage < pageIds.length}
                        onCheckedChange={(isOn) => pick(pageIds, isOn)}
                      />
                    )}
                  </TableHead>
                )}
                {visible.map(head)}
                {rowActions && (
                  <TableHead className="w-14">
                    <span className="sr-only">{labels.actions}</span>
                  </TableHead>
                )}
              </TableRow>
            </TableHeader>
            <TableBody
              className={cn(
                'transition-opacity motion-reduce:transition-none',
                loading && !isFirstLoad && 'opacity-60',
              )}
            >
              {isFirstLoad &&
                Array.from({ length: pageSize }, (_, index) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: these are all the same
                  <TableRow key={index} aria-hidden="true" className={rowClasses}>
                    {selectable && <TableCell className="max-md:hidden" />}
                    {visible.map((column) => (
                      <TableCell
                        key={column.id}
                        style={place(column)}
                        className={column === titleColumn ? titleClasses : cellClasses(column)}
                      >
                        <Skeleton
                          className={cn(
                            'h-3.5 w-20',
                            column === titleColumn && 'w-36',
                            column.numeric && 'ml-auto w-14',
                          )}
                        />
                      </TableCell>
                    ))}
                    {rowActions && <TableCell className="max-md:hidden" />}
                  </TableRow>
                ))}
              {shown.map(({ id, original: row }) => (
                <TableRow
                  key={id}
                  selected={selectable ? isPicked.has(id) : undefined}
                  className={rowClasses}
                >
                  {selectable && (
                    <TableCell className="w-11 pr-0 max-md:in-data-stacked:col-start-1 max-md:in-data-stacked:row-start-1 max-md:in-data-stacked:w-9">
                      <Checkbox
                        aria-label={labels.selectRow(title(row))}
                        className="align-middle"
                        checked={isPicked.has(id)}
                        onCheckedChange={(isOn) => pick([id], isOn)}
                      />
                    </TableCell>
                  )}
                  {visible.map((column) =>
                    column === titleColumn ? (
                      <TableHead
                        key={column.id}
                        scope="row"
                        style={place(column)}
                        className={titleClasses}
                      >
                        {content(column, row)}
                      </TableHead>
                    ) : (
                      <TableCell
                        key={column.id}
                        numeric={column.numeric ?? false}
                        style={place(column)}
                        className={cellClasses(column)}
                      >
                        {content(column, row)}
                      </TableCell>
                    ),
                  )}
                  {rowActions && (
                    <TableCell className="w-14 py-0 pr-2 pl-0 text-right max-md:in-data-stacked:-mr-3 max-md:in-data-stacked:col-start-4 max-md:in-data-stacked:row-start-1 max-md:in-data-stacked:w-11">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          aria-label={labels.rowActions(title(row))}
                          className={cn(
                            headButtonClasses,
                            'inline-grid size-8 place-items-center max-md:size-11',
                          )}
                        >
                          <Ellipsis aria-hidden="true" className="size-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" sideOffset={4} title={title(row)}>
                          {rowActions(row)}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {isEmpty && (
            <div className="grid justify-items-center gap-3 rounded-b-card border border-line p-10 text-center">
              <SearchX aria-hidden="true" className="size-6 text-ink-muted" />
              <p className="text-ui">{labels.noMatches}</p>
              <Button variant="outline" onClick={clearFilters}>
                {labels.clearFilters}
              </Button>
            </div>
          )}
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-ink-muted text-ui">
        <span role="status" className="tabular-nums">
          {loading
            ? labels.loading
            : total === 0
              ? labels.noResults
              : labels.range(from, Math.min(total, from + pageSize - 1), total)}
        </span>
        {total > 0 && (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 max-md:w-full">
            {/* biome-ignore lint/a11y/noLabelWithoutControl: the select is inside it */}
            <label className="flex items-center gap-2 max-md:hidden">
              {labels.rowsPerPage}
              <NativeSelect
                value={pageSize}
                onChange={({ currentTarget }) => change({ pageSize: Number(currentTarget.value) })}
                className="w-19 [&_select]:h-9"
              >
                {[...new Set([...pageSizes, pageSize])]
                  .sort((a, b) => a - b)
                  .map((size) => (
                    <NativeSelectOption key={size} value={size}>
                      {size}
                    </NativeSelectOption>
                  ))}
              </NativeSelect>
            </label>
            {pageCount > 1 && (
              <Pagination
                aria-label={labels.pages(label)}
                page={page}
                total={pageCount}
                onPageChange={(page) => change({ page })}
                className="max-md:w-full"
              />
            )}
          </div>
        )}
      </div>
    </div>
  )
}
