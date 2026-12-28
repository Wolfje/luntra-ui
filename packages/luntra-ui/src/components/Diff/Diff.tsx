'use client'

import { ChevronsUpDown } from 'lucide-react'
import {
  type ComponentProps,
  type CSSProperties,
  Fragment,
  type ReactNode,
  useId,
  useMemo,
  useState,
} from 'react'
import { cn } from '../../lib/cn.js'
import { useSmallScreen } from '../../lib/use-small-screen.js'
import { SegmentedControl, SegmentedControlItem } from '../SegmentedControl/SegmentedControl.js'
import {
  compare,
  type DiffLine,
  type DiffRow,
  type DiffSection,
  type DiffValue,
  hideUnchanged,
  toText,
} from './DiffLines.js'

export type { DiffValue } from './DiffLines.js'

export type DiffView = 'split' | 'inline'
type Side = 'before' | 'after'

export interface DiffLabels {
  /** Name the two sides, such as `Version 3` and `Version 4`. */
  before: string
  after: string
  /** Name the buttons for the view. */
  view: string
  split: string
  inline: string
  /** What screen readers say for the numbers beside the title. */
  changes: (added: number, removed: number) => string
  /** What screen readers say before a line that changed. */
  added: string
  removed: string
  /** Name the columns with line numbers, for screen readers. */
  beforeLine: string
  afterLine: string
  showUnchanged: (count: number) => string
  noChanges: string
}

const englishLabels: DiffLabels = {
  before: 'Before',
  after: 'After',
  view: 'View',
  split: 'Side by side',
  inline: 'Inline',
  changes: (added, removed) =>
    `${added} ${added === 1 ? 'line' : 'lines'} added, ${removed} removed`,
  added: 'Added:',
  removed: 'Removed:',
  beforeLine: 'Line before',
  afterLine: 'Line after',
  showUnchanged: (count) => `Show ${count} unchanged lines`,
  noChanges: 'No differences',
}

export interface DiffProps extends Omit<ComponentProps<'section'>, 'title' | 'children'> {
  /** What is compared, such as the name of a file. */
  title: ReactNode
  /** Text, or data to compare as JSON. `null` when there was nothing before. */
  before: DiffValue
  /** Text, or data to compare as JSON. `null` when there is nothing left. */
  after: DiffValue
  /** `split` puts the two beside each other. Small screens always show `inline`. */
  view?: DiffView
  defaultView?: DiffView
  onViewChange?: (view: DiffView) => void
  /** Whether people can choose the view. */
  showViews?: boolean
  /** How many unchanged lines stay around a change. `Infinity` shows them all. */
  context?: number
  /** Leaves out changes that are only spaces and tabs. */
  ignoreWhitespace?: boolean
  /** Its words in another language, and the names of the two sides. */
  labels?: Partial<DiffLabels>
}

const sideStyles = {
  before: { line: 'bg-danger-subtle', word: 'bg-danger/25', sign: '−', signColor: 'text-danger' },
  after: { line: 'bg-success-subtle', word: 'bg-success/25', sign: '+', signColor: 'text-success' },
}

const numberClasses = 'select-none px-2 text-right align-top text-ink-muted tabular-nums'

/** The text of a line, with its changed words marked. */
const Line = ({
  line,
  side,
  isChanged,
  label,
}: {
  line: DiffLine
  side: Side
  isChanged: boolean
  label: string
}) => {
  const { word, sign, signColor } = sideStyles[side]
  const Word = side === 'before' ? 'del' : 'ins'
  return (
    <>
      <span
        aria-hidden="true"
        className={cn('absolute top-0 left-2 select-none font-semibold', signColor)}
      >
        {isChanged && sign}
      </span>
      {isChanged && <span className="sr-only select-none">{label} </span>}
      {line.parts.map(({ text, isChanged: isWordChanged, start }) =>
        isWordChanged ? (
          <Word key={start} className={cn('rounded-xs no-underline forced-colors:underline', word)}>
            {text}
          </Word>
        ) : (
          <Fragment key={start}>{text}</Fragment>
        ),
      )}
    </>
  )
}

/** Each changed line gets a row of its own, first what was removed and then what was added. */
const toInlineRows = ({ isChanged, rows }: DiffSection): DiffRow[] =>
  isChanged
    ? [
        ...rows.flatMap(({ before }) => (before ? [{ before }] : [])),
        ...rows.flatMap(({ after }) => (after ? [{ after }] : [])),
      ]
    : rows

/** One function for every render, so that it only runs when the row appears. */
const focusRow = (row: HTMLTableRowElement | null) => row?.focus()

/** Shows what changed between two texts or JSON values, as a code review does. */
export const Diff = ({
  title,
  before,
  after,
  view: controlledView,
  defaultView = 'split',
  onViewChange,
  showViews = true,
  context = 3,
  ignoreWhitespace = false,
  labels: ownLabels,
  className,
  ...props
}: DiffProps) => {
  const labels = { ...englishLabels, ...ownLabels }
  const titleId = useId()
  const isSmall = useSmallScreen()
  const [ownView, setOwnView] = useState(defaultView)
  const chosenView = controlledView ?? ownView
  const isSplit = chosenView === 'split' && !isSmall
  // A selection stays on the side where it starts, so that people can copy one version.
  const [selecting, setSelecting] = useState<Side>()

  const beforeText = toText(before)
  const afterText = toText(after)
  const blocks = useMemo(
    () => compare(beforeText, afterText, { ignoreWhitespace }),
    [beforeText, afterText, ignoreWhitespace],
  )
  const sections = useMemo(() => hideUnchanged(blocks, context), [blocks, context])
  // Other sections means other text, so what was opened no longer counts.
  const [opened, setOpened] = useState({ sections, indexes: [] as number[] })
  const openIndexes = opened.sections === sections ? opened.indexes : []

  const changedRows = blocks.flatMap(({ isChanged, rows }) => (isChanged ? rows : []))
  const added = changedRows.filter((row) => row.after).length
  const removed = changedRows.filter((row) => row.before).length

  const allRows = blocks.flatMap(({ rows }) => rows)
  const lastNumber = Math.max(
    allRows.filter((row) => row.before).length,
    allRows.filter((row) => row.after).length,
  )
  const numberWidth: CSSProperties = { width: `calc(${String(lastNumber).length}ch + 1rem)` }

  const text = (row: DiffRow, side: Side, isChanged: boolean) => {
    const line = row[side]
    return (
      <td
        data-side={side}
        className={cn(
          'wrap-anywhere relative whitespace-pre-wrap py-0 pr-2 pl-6 align-top',
          isChanged && line && sideStyles[side].line,
          !line && 'bg-sunken',
          isSplit && selecting && selecting !== side && 'select-none',
        )}
      >
        {line && (
          <Line
            line={line}
            side={side}
            isChanged={isChanged}
            label={side === 'before' ? labels.removed : labels.added}
          />
        )}
      </td>
    )
  }

  const number = (row: DiffRow, side: Side, isChanged: boolean) => (
    <td
      className={cn(
        numberClasses,
        isChanged && row[side] && sideStyles[side].line,
        isSplit && !row[side] && 'bg-sunken',
        isSplit && side === 'after' && 'border-line border-l',
        // Inline, the line is on one side, and both numbers have its colour.
        !isSplit && isChanged && sideStyles[row.before ? 'before' : 'after'].line,
      )}
    >
      {row[side]?.number}
    </td>
  )

  return (
    <section
      aria-labelledby={titleId}
      {...props}
      data-view={isSplit ? 'split' : 'inline'}
      className={cn(
        'w-full overflow-hidden rounded-card border border-line bg-surface text-ink',
        className,
      )}
    >
      <div className="flex min-h-14 flex-wrap items-center gap-x-4 gap-y-2 border-line border-b px-4 py-2">
        <div id={titleId} className="wrap-anywhere min-w-0 font-semibold text-ui">
          {title}
        </div>
        <div className="font-semibold text-caption tabular-nums">
          <span aria-hidden="true" className="flex gap-2">
            <span className="text-success">+{added}</span>
            <span className="text-danger">−{removed}</span>
          </span>
          <span className="sr-only">{labels.changes(added, removed)}</span>
        </div>
        {showViews && (
          <SegmentedControl
            aria-label={labels.view}
            value={chosenView}
            onValueChange={(next) => {
              setOwnView(next as DiffView)
              onViewChange?.(next as DiffView)
            }}
            className="ml-auto max-md:hidden"
          >
            <SegmentedControlItem value="split">{labels.split}</SegmentedControlItem>
            <SegmentedControlItem value="inline">{labels.inline}</SegmentedControlItem>
          </SegmentedControl>
        )}
      </div>
      {changedRows.length === 0 ? (
        <p className="px-4 py-8 text-center text-ink-muted text-ui">{labels.noChanges}</p>
      ) : (
        <table
          aria-labelledby={titleId}
          onMouseDown={(event) => {
            const cell = (event.target as Element).closest<HTMLElement>('[data-side]')
            setSelecting(cell?.dataset.side as Side | undefined)
          }}
          className="w-full table-fixed border-collapse font-mono text-caption leading-5"
        >
          <colgroup>
            <col style={numberWidth} />
            {isSplit && <col />}
            <col style={numberWidth} />
            <col />
          </colgroup>
          <thead className={cn('font-sans', !isSplit && 'sr-only')}>
            <tr className="border-line border-b text-left text-ink-muted">
              {isSplit ? (
                <>
                  <th scope="col">
                    <span className="sr-only">{labels.beforeLine}</span>
                  </th>
                  <th scope="col" className="wrap-anywhere py-1.5 pr-2 pl-6 font-medium">
                    {labels.before}
                  </th>
                  <th scope="col" className="border-line border-l">
                    <span className="sr-only">{labels.afterLine}</span>
                  </th>
                  <th scope="col" className="wrap-anywhere py-1.5 pr-2 pl-6 font-medium">
                    {labels.after}
                  </th>
                </>
              ) : (
                <>
                  <th scope="col">{labels.beforeLine}</th>
                  <th scope="col">{labels.afterLine}</th>
                  <th scope="col">
                    {labels.before}, {labels.after}
                  </th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {sections.map((section, index) => {
              const { isChanged, isHidden, rows } = section
              const first = rows[0]
              const key = `${first?.before?.number}-${first?.after?.number}`
              const isOpened = openIndexes.includes(index)
              if (isHidden && !isOpened) {
                return (
                  <tr
                    key={key}
                    className="border-line border-y bg-primary-subtle first:border-t-0 last:border-b-0"
                  >
                    <td colSpan={isSplit ? 4 : 3} className="p-0">
                      <button
                        type="button"
                        onClick={() => setOpened({ sections, indexes: [...openIndexes, index] })}
                        className="flex h-9 w-full cursor-pointer items-center gap-2 px-2 font-sans text-caption text-primary-ink hover:underline focus-visible:outline-2 focus-visible:outline-focus focus-visible:-outline-offset-2 max-md:h-11"
                      >
                        <ChevronsUpDown aria-hidden="true" className="size-4 shrink-0" />
                        {labels.showUnchanged(rows.length)}
                      </button>
                    </td>
                  </tr>
                )
              }
              return (isSplit ? rows : toInlineRows(section)).map((row, rowIndex) => {
                const isFirstOpened = isOpened && rowIndex === 0
                return (
                  <tr
                    key={`${row.before?.number}-${row.after?.number}`}
                    data-added={isChanged && row.after ? '' : undefined}
                    data-removed={isChanged && row.before ? '' : undefined}
                    // The button is gone, so the first line that it opened gets the focus.
                    tabIndex={isFirstOpened ? -1 : undefined}
                    ref={isFirstOpened ? focusRow : undefined}
                    className="focus-visible:outline-2 focus-visible:outline-focus focus-visible:-outline-offset-2"
                  >
                    {number(row, 'before', isChanged)}
                    {isSplit && text(row, 'before', isChanged)}
                    {number(row, 'after', isChanged)}
                    {text(row, isSplit || row.after ? 'after' : 'before', isChanged)}
                  </tr>
                )
              })
            })}
          </tbody>
        </table>
      )}
    </section>
  )
}
