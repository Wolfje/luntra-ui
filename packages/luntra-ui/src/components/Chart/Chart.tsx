'use client'

import { ChartColumn } from 'lucide-react'
import { type ComponentProps, type ReactNode, useEffect, useId, useState } from 'react'
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Line,
  Pie,
  PieChart,
  type PieSectorShapeProps,
  Rectangle,
  type RectangleProps,
  ResponsiveContainer,
  Sector,
  Tooltip,
  useActiveTooltipDataPoints,
  useIsTooltipActive,
  XAxis,
  YAxis,
} from 'recharts'
import { cn } from '../../lib/cn.js'
import { usePageLanguage } from '../../lib/dates.js'
import { Button } from '../Button/Button.js'
import { Skeleton } from '../Skeleton/Skeleton.js'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../Table/Table.js'

export type ChartType = 'line' | 'area' | 'bar' | 'stacked' | 'ranked' | 'donut'

type ChartRow = Record<string, unknown>

export interface ChartSeries {
  /** The field of the row that has its number. */
  key: string
  label: string
  /** Its colour, `--chart-1` to `--chart-5`. Without it, its place in the list. */
  color?: 1 | 2 | 3 | 4 | 5
}

export interface ChartLabels {
  showTable: string
  showChart: string
  /** Below the numbers of each series, in the panel beside the pointer. */
  total: string
  /** The part of a donut that holds everything after the fourth. */
  other: string
  /** The column with the share of the whole, in the table of a donut. */
  share: string
  empty: string
  loading: string
  /** Read out when people reach the chart with the keyboard. */
  hint: string
}

const englishLabels: ChartLabels = {
  showTable: 'Show table',
  showChart: 'Show chart',
  total: 'Total',
  other: 'Other',
  share: 'Share',
  empty: 'No data yet',
  loading: 'Loading',
  hint: 'Use the left and right arrow keys to read each value.',
}

export interface ChartProps extends Omit<ComponentProps<'figure'>, 'title' | 'children'> {
  /** How the numbers show. `ranked` and `donut` use the first series only. */
  type: ChartType
  /** Says what the chart is about. It names the chart for screen readers too. */
  title: string
  /** The unit and the period, such as `Per month, 2026`. */
  description?: ReactNode
  /** The level of the title, to fit the headings of the page. */
  level?: 2 | 3 | 4 | 5 | 6
  /** Each row has its name, and a number for each series. */
  data: object[]
  /** The field of the row that has its name, such as `month`. */
  x: string
  /** The name of that field for people, above the first column of the table. */
  xLabel?: string
  series: ChartSeries[]
  /** Writes a number for people. */
  format?: (value: number) => string
  /** Writes a number on the axis, where there is less room. */
  formatAxis?: (value: number) => string
  /** The height of the plot in pixels. */
  height?: number
  /** Your own controls beside the title. */
  actions?: ReactNode
  /** Shows the shape of a chart while the data is on its way. */
  loading?: boolean
  /** Shown when there is no data. */
  empty?: ReactNode
  /** Its words in another language. */
  labels?: Partial<ChartLabels>
}

/** The table is as small as the text of the chart. */
const cellClasses = 'h-8 px-3 py-1.5'

const colorOf = (index: number, color?: number) => `var(--chart-${color ?? Math.min(index + 1, 5)})`

const numberOf = (row: ChartRow, key: string) => {
  const value = row[key]
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined
}

const Swatch = ({ color }: { color: string }) => (
  <span
    aria-hidden="true"
    className="size-2.5 shrink-0 rounded-[3px] forced-color-adjust-none"
    style={{ background: color }}
  />
)

interface LegendButtonProps extends ComponentProps<'button'> {
  isOn: boolean
  color: string
}

const LegendButton = ({ isOn, color, className, children, ...props }: LegendButtonProps) => (
  <button
    {...props}
    type="button"
    aria-pressed={isOn}
    className={cn(
      'inline-flex h-8 cursor-pointer items-center gap-2 rounded-tag px-2 text-caption text-ink hover:bg-hover focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 disabled:cursor-default disabled:opacity-50 aria-[pressed=false]:text-ink-muted aria-[pressed=false]:line-through max-md:h-11',
      className,
    )}
  >
    <Swatch color={color} />
    {children}
  </button>
)

/** What people see while they point at a value, and what screen readers hear. */
interface Words {
  title: string
  rows: { label: string; value: string; color?: string }[]
}

/** Follows the pointer and the arrow keys, for the live region outside the plot. */
const ActiveRow = ({ onChange }: { onChange: (row: ChartRow | undefined) => void }) => {
  const isActive = useIsTooltipActive()
  const row = useActiveTooltipDataPoints<ChartRow>()?.[0]
  const active = isActive ? row : undefined
  useEffect(() => onChange(active), [active, onChange])
  return null
}

const Panel = ({ words: { title, rows } }: { words: Words }) => (
  <div
    aria-hidden="true"
    className="grid min-w-36 gap-1 rounded-control bg-overlay p-2.5 text-caption text-ink shadow-overlay"
  >
    <span className="font-medium">{title}</span>
    {rows.map(({ label, value, color }) => (
      <span key={label} className="flex items-center gap-2">
        {color && (
          <span className="h-0.5 w-3 forced-color-adjust-none" style={{ background: color }} />
        )}
        <span className="flex-1 text-ink-muted">{label}</span>
        <strong className="font-semibold tabular-nums">{value}</strong>
      </span>
    ))}
  </div>
)

const axisText = { fill: 'var(--ink-muted)', className: 'text-caption tabular-nums' }

interface PlotProps extends Pick<ChartProps, 'x' | 'title'> {
  data: ChartRow[]
  type: 'line' | 'area' | 'bar' | 'stacked'
  series: (ChartSeries & { fill: string })[]
  formatAxis: (value: number) => string
  height: number
  hint: string
  words: (row: ChartRow) => Words
}

/** Names at the end of lines collide when the last values are close. The legend names them too. */
const hasRoomForNames = ({
  data,
  series,
  height,
}: Pick<PlotProps, 'data' | 'series' | 'height'>) => {
  const values = data.flatMap((row) => series.map(({ key }) => numberOf(row, key) ?? 0))
  const span = Math.max(...values, 0) - Math.min(...values, 0) || 1
  const ends = series
    .map(({ key }) => ((numberOf(data.at(-1) ?? {}, key) ?? 0) / span) * (height - 36))
    .sort((a, b) => a - b)
  return (
    series.every(({ label }) => label.length <= 10) &&
    ends.every((end, index) => index === 0 || end - (ends[index - 1] ?? 0) >= 16)
  )
}

const Plot = ({ type, title, data, x, series, formatAxis, height, hint, words }: PlotProps) => {
  const [active, setActive] = useState<ChartRow>()
  const hintId = useId()
  const isLine = type === 'line' || type === 'area'
  // They only differ in how they mark the value under the pointer: with a line, or a band.
  const Frame = isLine ? ComposedChart : BarChart
  const named = isLine && hasRoomForNames({ data, series, height })
  const spoken = active && words(active)

  /** Names a line at its last value. */
  const endName =
    (label: string) =>
    ({ index, x, y }: { index?: number; x?: number | string; y?: number | string }) =>
      index === data.length - 1 ? (
        <text x={Number(x) + 10} y={Number(y) + 4} className="fill-ink text-caption">
          {label}
        </text>
      ) : null

  /** A dot at the last value, with a ring in the colour of the page around it. */
  const endDot =
    (fill: string) =>
    ({ index, cx, cy }: { index?: number; cx?: number; cy?: number }) =>
      index === data.length - 1 && cy !== undefined ? (
        <circle
          key="end"
          cx={cx}
          cy={cy}
          r={5}
          fill={fill}
          stroke="var(--surface)"
          strokeWidth={2}
        />
      ) : (
        <g key={index} />
      )

  /** Stacked parts have a gap between them, and only the top one is round. */
  const bar =
    (index: number) =>
    ({ x, y, width, height = 0, fill }: RectangleProps) => {
      const isStacked = type === 'stacked'
      const gap = isStacked && index > 0 ? Math.min(2, height) : 0
      return (
        <Rectangle
          x={x}
          y={y}
          width={width}
          height={height - gap}
          fill={fill}
          radius={!isStacked || index === series.length - 1 ? [4, 4, 0, 0] : 0}
        />
      )
    }

  return (
    <>
      <ResponsiveContainer
        width="100%"
        height={height}
        // What a server draws. It is cut off where the screen is smaller, until the browser knows.
        initialDimension={{ width: 600, height }}
        className="overflow-x-clip"
      >
        <Frame
          data={data}
          margin={{ top: 10, right: named ? 66 : 8, bottom: 0, left: 0 }}
          barGap={2}
          barCategoryGap="12%"
          // Recharts takes the arrow keys on this element.
          {...{ 'aria-label': title, 'aria-describedby': hintId }}
          className="[&_.recharts-surface]:rounded-control [&_.recharts-surface:focus:not(:focus-visible)]:outline-none [&_.recharts-surface:focus-visible]:outline-2 [&_.recharts-surface:focus-visible]:outline-focus [&_.recharts-surface:focus-visible]:-outline-offset-2"
        >
          <CartesianGrid vertical={false} stroke="var(--line)" />
          <XAxis
            dataKey={x}
            axisLine={false}
            tickLine={false}
            tick={axisText}
            tickMargin={8}
            minTickGap={12}
            scale={isLine ? 'point' : 'band'}
            height={26}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={axisText}
            tickFormatter={formatAxis}
            width={48}
          />
          <Tooltip
            cursor={
              isLine
                ? { stroke: 'var(--line-strong)' }
                : { fill: 'var(--hover)', stroke: 'none', radius: 4 }
            }
            isAnimationActive={false}
            content={({ active, payload }) => {
              const row = payload?.[0]?.payload as ChartRow | undefined
              return active && row ? <Panel words={words(row)} /> : null
            }}
          />
          {series.map(({ key, label, fill }, index) => {
            const shared = { dataKey: key, name: label, isAnimationActive: false }
            const line = {
              ...shared,
              stroke: fill,
              strokeWidth: 2,
              strokeLinecap: 'round' as const,
              strokeLinejoin: 'round' as const,
              dot: endDot(fill),
              activeDot: { r: 5, fill, stroke: 'var(--surface)', strokeWidth: 2 },
              ...(named && { label: endName(label) }),
            }
            if (type === 'line') return <Line key={key} {...line} />
            if (type === 'area') return <Area key={key} {...line} fill={fill} fillOpacity={0.14} />
            return (
              <Bar
                key={key}
                {...shared}
                fill={fill}
                maxBarSize={24}
                shape={bar(index)}
                {...(type === 'stacked' && { stackId: 'all' })}
              />
            )
          })}
          <ActiveRow onChange={setActive} />
        </Frame>
      </ResponsiveContainer>
      <span id={hintId} hidden>
        {hint}
      </span>
      <span role="status" className="sr-only">
        {spoken &&
          `${spoken.title}: ${spoken.rows.map(({ label, value }) => `${label} ${value}`).join(', ')}`}
      </span>
    </>
  )
}

interface Part {
  name: string
  value: number
  color: string
}

interface PartsProps {
  parts: Part[]
  format: (value: number) => string
}

/** Bars from the highest number to the lowest. The numbers are there as text. */
const Ranked = ({ parts, format }: PartsProps) => {
  const highest = Math.max(...parts.map(({ value }) => value)) || 1
  return (
    <ol className="grid gap-3">
      {parts.map(({ name, value }) => (
        <li key={name} className="grid grid-cols-[minmax(0,7rem)_1fr] items-center gap-3">
          <span className="truncate text-caption" title={name}>
            {name}
          </span>
          <span className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-4 rounded-r-[4px] bg-chart-1 forced-color-adjust-none"
              // Leaves room for the number after the longest bar.
              style={{ width: `calc((100% - 4rem) * ${Math.max(0, value) / highest})` }}
            />
            <span className="text-caption tabular-nums">{format(value)}</span>
          </span>
        </li>
      ))}
    </ol>
  )
}

/** Parts of a whole. The list beside it has the names and numbers, and hides a part. */
const Donut = ({
  title,
  parts,
  format,
  percent,
  unit,
}: PartsProps & { title: string; percent: (share: number) => string; unit: string }) => {
  const [hidden, setHidden] = useState<string[]>([])
  const [hot, setHot] = useState<string>()
  const shown = parts.filter(({ name }) => !hidden.includes(name))
  const total = shown.reduce((sum, { value }) => sum + value, 0)
  const hotPart = shown.find(({ name }) => name === hot)
  const share = (value: number) => percent(total ? value / total : 0)

  const toggle = (name: string) => {
    if (hidden.includes(name)) setHidden(hidden.filter((one) => one !== name))
    else if (shown.length > 1) setHidden([...hidden, name])
  }

  const slice = ({ isActive: _, payload, ...props }: PieSectorShapeProps) => {
    const { name, color } = payload as Part
    return (
      <Sector
        {...props}
        fill={color}
        stroke="var(--surface)"
        strokeWidth={2}
        outerRadius={(props.outerRadius ?? 80) + (name === hot ? 4 : 0)}
      />
    )
  }

  return (
    <div className="flex flex-wrap items-center gap-6 max-md:justify-center">
      <div aria-hidden="true" className="relative size-43 shrink-0">
        <PieChart width={172} height={172} accessibilityLayer={false}>
          <Pie
            data={shown}
            dataKey="value"
            nameKey="name"
            innerRadius={54}
            outerRadius={80}
            startAngle={90}
            endAngle={-270}
            isAnimationActive={false}
            rootTabIndex={-1}
            shape={slice}
            onMouseEnter={(_, index) => setHot(shown[index]?.name)}
            onMouseLeave={() => setHot(undefined)}
          />
        </PieChart>
        <span className="pointer-events-none absolute inset-0 grid place-content-center px-9 text-center">
          <strong className="font-semibold text-heading tabular-nums">
            {hotPart ? share(hotPart.value) : format(total)}
          </strong>
          <span className="truncate text-caption text-ink-muted">{hotPart?.name ?? unit}</span>
        </span>
      </div>
      {/* biome-ignore lint/a11y/useSemanticElements: these are buttons, not fields */}
      <div role="group" aria-label={title} className="grid min-w-48 flex-1">
        {parts.map(({ name, value, color }) => {
          const isOn = !hidden.includes(name)
          return (
            <LegendButton
              key={name}
              isOn={isOn}
              color={color}
              onClick={() => toggle(name)}
              onPointerEnter={() => setHot(name)}
              onPointerLeave={() => setHot(undefined)}
              onFocus={() => setHot(name)}
              onBlur={() => setHot(undefined)}
              className={cn('w-full', name === hot && 'bg-hover')}
            >
              <span className="flex-1 truncate text-left">{name}</span>{' '}
              <span className="text-ink-muted tabular-nums">{format(value)}</span>{' '}
              <span className="w-10 text-right tabular-nums">{isOn && share(value)}</span>
            </LegendButton>
          )
        })}
      </div>
    </div>
  )
}

/** Four parts and one with all the others: more colours are hard to tell apart. */
const joinSmall = (parts: Part[], other: string): Part[] => {
  if (parts.length <= 5) return parts
  const value = parts.slice(4).reduce((sum, part) => sum + part.value, 0)
  return [...parts.slice(0, 4), { name: other, value, color: 'var(--chart-5)' }]
}

/** Numbers as a picture, with a legend that hides series and the same numbers as a table. */
export const Chart = ({
  type,
  title,
  description,
  level = 3,
  data: rows,
  x,
  xLabel = '',
  series,
  format: ownFormat,
  formatAxis: ownFormatAxis,
  height = 230,
  actions,
  loading = false,
  empty,
  labels: ownLabels,
  className,
  ...props
}: ChartProps) => {
  const data = rows as ChartRow[]
  const labels = { ...englishLabels, ...ownLabels }
  const language = usePageLanguage()
  const [hidden, setHidden] = useState<string[]>([])
  const [isTable, setIsTable] = useState(false)
  const titleId = useId()
  const Heading = `h${level}` as const

  const format = ownFormat ?? new Intl.NumberFormat(language).format
  const formatAxis =
    ownFormatAxis ??
    ownFormat ??
    new Intl.NumberFormat(language, {
      notation: 'compact',
      maximumSignificantDigits: 3,
    }).format
  const percent = new Intl.NumberFormat(language, { style: 'percent' }).format

  const isParts = type === 'ranked' || type === 'donut'
  const colored = series.map((one, index) => ({ ...one, fill: colorOf(index, one.color) }))
  const shown = colored.filter(({ key }) => !hidden.includes(key))
  const [first] = series
  const sorted = first
    ? data
        .map((row) => ({ name: String(row[x]), value: numberOf(row, first.key) ?? 0 }))
        .sort((a, b) => b.value - a.value)
        .map((part, index) => ({ ...part, color: colorOf(index) }))
    : []
  const parts = type === 'donut' ? joinSmall(sorted, labels.other) : sorted
  const total = sorted.reduce((sum, { value }) => sum + value, 0)

  const words = (row: ChartRow): Words => {
    const values = shown.flatMap(({ key, label, fill }) => {
      const value = numberOf(row, key)
      return value === undefined ? [] : [{ label, value, color: fill }]
    })
    return {
      title: String(row[x]),
      rows: [
        ...values.map((one) => ({ ...one, value: format(one.value) })),
        ...(type === 'stacked' && values.length > 1
          ? [
              {
                label: labels.total,
                value: format(values.reduce((sum, one) => sum + one.value, 0)),
              },
            ]
          : []),
      ],
    }
  }

  const toggle = (key: string) => {
    if (hidden.includes(key)) setHidden(hidden.filter((one) => one !== key))
    // The last one stays, because a chart without lines looks broken.
    else if (shown.length > 1) setHidden([...hidden, key])
  }

  const table = () => (
    <Table mobile="scroll" aria-labelledby={titleId} className="[&_table]:text-caption">
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead scope="col" className={cellClasses}>
            {xLabel || <span className="sr-only">{x}</span>}
          </TableHead>
          {(isParts ? series.slice(0, 1) : series).map(({ key, label }) => (
            <TableHead key={key} scope="col" numeric className={cellClasses}>
              {label}
            </TableHead>
          ))}
          {type === 'donut' && (
            <TableHead scope="col" numeric className={cellClasses}>
              {labels.share}
            </TableHead>
          )}
        </TableRow>
      </TableHeader>
      <TableBody>
        {isParts
          ? sorted.map(({ name, value }) => (
              <TableRow key={name}>
                <TableHead scope="row" className={cellClasses}>
                  {name}
                </TableHead>
                <TableCell numeric className={cellClasses}>
                  {format(value)}
                </TableCell>
                {type === 'donut' && (
                  <TableCell numeric className={cellClasses}>
                    {percent(total ? value / total : 0)}
                  </TableCell>
                )}
              </TableRow>
            ))
          : data.map((row) => (
              <TableRow key={String(row[x])}>
                <TableHead scope="row" className={cellClasses}>
                  {String(row[x])}
                </TableHead>
                {series.map(({ key }) => {
                  const value = numberOf(row, key)
                  return (
                    <TableCell key={key} numeric className={cellClasses}>
                      {value === undefined ? '–' : format(value)}
                    </TableCell>
                  )
                })}
              </TableRow>
            ))}
      </TableBody>
    </Table>
  )

  const picture = () => {
    if (type === 'ranked') return <Ranked parts={parts} format={format} />
    if (type === 'donut')
      return (
        <Donut
          title={title}
          parts={parts}
          format={format}
          percent={percent}
          unit={first?.label ?? ''}
        />
      )
    return (
      <Plot
        type={type}
        title={title}
        data={data}
        x={x}
        series={shown}
        formatAxis={formatAxis}
        height={height}
        hint={labels.hint}
        words={words}
      />
    )
  }

  const isEmpty = data.length === 0 || series.length === 0

  const body = () => {
    if (loading)
      return (
        <>
          <span role="status" className="sr-only">
            {labels.loading}
          </span>
          <div
            aria-hidden="true"
            className="flex items-end gap-3 border-line border-b"
            style={{ height }}
          >
            {['45%', '70%', '55%', '85%', '65%'].map((height) => (
              <Skeleton key={height} className="flex-1 rounded-b-none" style={{ height }} />
            ))}
          </div>
        </>
      )
    if (isEmpty)
      return (
        <div
          className="grid place-content-center justify-items-center gap-1 text-center text-ui"
          style={{ minHeight: height }}
        >
          {empty ?? (
            <>
              <ChartColumn aria-hidden="true" className="size-6 text-ink-muted" />
              <p>{labels.empty}</p>
            </>
          )}
        </div>
      )
    return (
      <>
        {isTable ? table() : picture()}
        <div className="mt-2 -mr-2 -ml-2 flex flex-wrap items-center">
          {!isParts &&
            colored.length > 1 &&
            colored.map(({ key, label, fill }) => (
              <LegendButton
                key={key}
                isOn={!hidden.includes(key)}
                color={fill}
                disabled={isTable}
                onClick={() => toggle(key)}
              >
                {label}
              </LegendButton>
            ))}
          <Button
            variant="ghost"
            size="sm"
            className="ml-auto text-ink-muted"
            onClick={() => setIsTable(!isTable)}
          >
            {isTable ? labels.showChart : labels.showTable}
          </Button>
        </div>
      </>
    )
  }

  return (
    <figure
      {...props}
      aria-labelledby={titleId}
      aria-busy={loading}
      className={cn(
        'min-w-0 rounded-card border border-line bg-surface p-5 text-ink max-md:p-4',
        className,
      )}
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <Heading id={titleId} className="font-semibold text-ui">
            {title}
          </Heading>
          {description && <p className="text-caption text-ink-muted">{description}</p>}
        </div>
        {actions}
      </div>
      {body()}
    </figure>
  )
}
