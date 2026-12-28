'use client'

import { ArrowDown, ArrowUp, Minus } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '../../lib/cn.js'
import { usePageLanguage } from '../../lib/dates.js'

export interface StatTileLabels {
  /** Read out before the change, where people see an arrow. */
  up: string
  down: string
  same: string
}

export interface StatTileProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** What the number is about. */
  label: ReactNode
  /** The number. Text shows as it is. */
  value: number | string
  /** Writes the number for people. */
  format?: (value: number) => string
  /** How much it changed. `0.019` is 1.9% more. */
  change?: number
  /** Writes the change, without its sign. */
  formatChange?: (change: number) => string
  /** What it changed from, such as `since November`. */
  period?: ReactNode
  /** Which way is good news. It sets the colour of the change. */
  goodWhen?: 'up' | 'down'
  /** The numbers up to now, oldest first, for the small line. */
  trend?: number[]
  /** Its words in another language. */
  labels?: Partial<StatTileLabels>
}

/** The shape of the last values. The number and the change say the same in text. */
const Sparkline = ({ values }: { values: number[] }) => {
  const [width, height] = [72, 32]
  const lowest = Math.min(...values)
  const range = Math.max(...values) - lowest
  const points = values.map((value, index) => ({
    x: 5 + (index * (width - 10)) / (values.length - 1),
    // A line that never changes runs through the middle.
    y: height - 6 - (range ? (value - lowest) / range : 0.5) * (height - 12),
  }))
  const last = points.at(-1)
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      className="shrink-0"
    >
      <polyline
        points={points.map(({ x, y }) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}
        fill="none"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-line-strong"
      />
      <circle
        cx={last?.x}
        cy={last?.y}
        r={4}
        strokeWidth={2}
        className="fill-chart-1 stroke-surface"
      />
    </svg>
  )
}

/** One number with its change and its recent trend. */
export const StatTile = ({
  label,
  value,
  format,
  change,
  formatChange,
  period,
  goodWhen = 'up',
  trend = [],
  labels,
  className,
  ...props
}: StatTileProps) => {
  const language = usePageLanguage()
  const { up, down, same } = { up: 'Up', down: 'Down', same: 'No change', ...labels }
  const formatNumber = format ?? new Intl.NumberFormat(language).format
  const formatSize =
    formatChange ??
    new Intl.NumberFormat(language, { style: 'percent', maximumFractionDigits: 1 }).format

  const direction = change === undefined || change === 0 ? 'same' : change > 0 ? 'up' : 'down'
  const Icon = { up: ArrowUp, down: ArrowDown, same: Minus }[direction]
  const word = { up, down, same }[direction]

  return (
    <div
      {...props}
      className={cn(
        'min-w-0 rounded-card border border-line bg-surface p-5 text-ink max-md:p-4',
        className,
      )}
    >
      <p className="text-caption text-ink-muted">{label}</p>
      <div className="mt-1 flex items-end justify-between gap-3">
        <strong className="text-title">
          {typeof value === 'number' ? formatNumber(value) : value}
        </strong>
        {trend.length > 1 && <Sparkline values={trend} />}
      </div>
      {(change !== undefined || period) && (
        <p className="mt-1 flex flex-wrap items-center gap-1 text-caption text-ink-muted">
          {change !== undefined && (
            <span
              className={cn(
                'inline-flex items-center gap-1 tabular-nums',
                direction !== 'same' && (direction === goodWhen ? 'text-success' : 'text-danger'),
              )}
            >
              <Icon aria-hidden="true" className="size-3.5" />
              <span className="sr-only">{word}</span> {formatSize(Math.abs(change))}
            </span>
          )}{' '}
          {period}
        </p>
      )}
    </div>
  )
}
