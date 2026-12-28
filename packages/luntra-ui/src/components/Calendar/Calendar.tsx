'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  type DayButtonProps,
  DayPicker,
  type Matcher,
  type PropsRange,
  type PropsSingle,
} from 'react-day-picker'
import { cn } from '../../lib/cn.js'
import { firstWeekday, toDate, toDay, usePageLanguage, useToday } from '../../lib/dates.js'
import { useSmallScreen } from '../../lib/use-small-screen.js'
import { buttonVariants } from '../Button/Button.js'

/** Two days such as `2026-12-22` and `2026-12-30`, both included. */
export interface DateRange {
  from: string
  to: string
}

export interface CalendarLabels {
  previousMonth: string
  nextMonth: string
}

export interface CalendarBaseProps {
  /** The first day that people can pick. */
  min?: string
  /** The last day that people can pick. */
  max?: string
  /** Switches days off. It gets a day such as `2026-12-28`. */
  isDayDisabled?: (day: string) => boolean
  /** How many months show side by side. Small screens always show one. */
  numberOfMonths?: number
  /** The month to start with, as any day in it. Without it, that of the value or of today. */
  defaultMonth?: string
  /** A language such as `en-GB`. Without it, the language of the page. */
  locale?: string
  /** Moves the keyboard to the chosen day at once. */
  autoFocus?: boolean
  /** The words for screen readers, in another language. */
  labels?: Partial<CalendarLabels>
  id?: string
  className?: string
  'aria-label'?: string
  'aria-labelledby'?: string
}

export type CalendarProps = CalendarBaseProps &
  (
    | {
        /** `single` picks one day, and `range` a first and a last day. */
        mode?: 'single'
        value?: string | null
        defaultValue?: string | null
        onValueChange?: (value: string) => void
      }
    | {
        mode: 'range'
        value?: DateRange | null
        defaultValue?: DateRange | null
        /** Runs once both days are picked. */
        onValueChange?: (value: DateRange) => void
      }
  )

const CalendarDay = ({ day, modifiers, className, ...props }: DayButtonProps) => {
  const ref = useRef<HTMLButtonElement>(null)
  const { focused, selected, range_start: isStart, range_end: isEnd } = modifiers
  const isBetween = Boolean(modifiers.between)
  const isJoined = isStart !== isEnd || (selected && modifiers.pending)

  useEffect(() => {
    if (focused) ref.current?.focus()
  }, [focused])

  return (
    <button
      {...props}
      ref={ref}
      className={cn(
        'grid h-9 w-full cursor-pointer place-items-center rounded-control font-normal text-ui tabular-nums hover:bg-hover focus-visible:relative focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 disabled:pointer-events-none disabled:text-ink-muted disabled:line-through aria-disabled:text-ink-muted aria-disabled:line-through max-md:h-11',
        modifiers.today && 'ring-1 ring-line-strong ring-inset',
        isBetween
          ? [
              'rounded-none bg-primary-subtle text-primary-ink hover:bg-primary-subtle',
              modifiers.row_start && 'rounded-s-control',
              modifiers.row_end && 'rounded-e-control',
            ]
          : selected && [
              'bg-primary font-semibold text-on-primary hover:bg-primary',
              isJoined && !isEnd && !modifiers.row_end && 'rounded-e-none',
              isJoined && isEnd && !modifiers.row_start && 'rounded-s-none',
            ],
        className,
      )}
    />
  )
}

const components = {
  DayButton: CalendarDay,
  Chevron: ({ orientation }: { orientation?: 'left' | 'right' | 'up' | 'down' }) => {
    const Icon = orientation === 'left' ? ChevronLeft : ChevronRight
    return <Icon aria-hidden="true" />
  },
}

const navButton = cn(
  buttonVariants({ variant: 'ghost', size: 'icon' }),
  'row-start-1 size-8 aria-disabled:pointer-events-none aria-disabled:opacity-45 max-md:size-11',
)
const classNames = {
  root: 'w-fit max-w-full max-md:w-full',
  months: 'flex gap-6',
  month:
    'grid w-63 grid-cols-[--spacing(8)_minmax(0,1fr)_--spacing(8)] items-center gap-y-2 max-md:w-full max-md:grid-cols-[--spacing(11)_minmax(0,1fr)_--spacing(11)]',
  button_previous: cn(navButton, 'col-start-1'),
  button_next: cn(navButton, 'col-start-3'),
  month_caption: 'col-start-2 row-start-1 text-center',
  caption_label: 'font-semibold text-ui',
  month_grid: 'col-span-3 w-full table-fixed border-collapse',
  weekday: 'h-7 pb-1 align-top font-normal text-caption text-ink-muted',
  day: 'p-0 pb-1',
}

/** `Mo` in languages that shorten well, and one sign in the others. */
const weekdayName = (date: Date, locale: string) => {
  const short = date.toLocaleDateString(locale, { weekday: 'short' })
  return /^\p{Script=Latin}/u.test(short)
    ? short.slice(0, 2)
    : date.toLocaleDateString(locale, { weekday: 'narrow' })
}

/** A month to pick a day or a range from. Days are text such as `2026-12-28`, without a time zone. */
export const Calendar = ({
  mode = 'single',
  value: valueProp,
  defaultValue,
  onValueChange,
  min,
  max,
  isDayDisabled,
  numberOfMonths = 1,
  defaultMonth,
  locale: localeProp,
  labels,
  className,
  ...props
}: CalendarProps) => {
  const pageLanguage = usePageLanguage()
  const locale = localeProp ?? pageLanguage
  const today = useToday()
  const months = useSmallScreen() ? 1 : numberOfMonths
  const weekStart = firstWeekday(locale)

  const [ownValue, setOwnValue] = useState(defaultValue)
  const value = (valueProp === undefined ? ownValue : valueProp) ?? null
  const chosen: DateRange | null = typeof value === 'string' ? { from: value, to: value } : value

  // The first day of a range that isn't finished, and the day that people point at.
  const [first, setFirst] = useState<string | null>(null)
  const [pointed, setPointed] = useState<string | null>(null)

  // Goes to a value that comes from outside, unless its month is already in view.
  const [month, setMonth] = useState(defaultMonth ?? chosen?.from)
  const [seen, setSeen] = useState(chosen?.from)
  const shown = month ?? today
  if (chosen?.from !== seen) {
    setSeen(chosen?.from)
    if (chosen) {
      const last = shown && toDate(shown)
      if (last) last.setMonth(last.getMonth() + months, 0)
      const isInView =
        shown && last && chosen.from.slice(0, 7) >= shown.slice(0, 7) && chosen.from <= toDay(last)
      if (!isInView) setMonth(chosen.from)
      setFirst(null)
    }
  }

  const pick = (day: string) => {
    if (mode === 'single') {
      setOwnValue(day)
      ;(onValueChange as ((value: string) => void) | undefined)?.(day)
      return
    }
    if (first === null || day < first) {
      setFirst(day)
      setPointed(null)
      return
    }
    const range = { from: first, to: day }
    setFirst(null)
    setSeen(range.from)
    setOwnValue(range)
    ;(onValueChange as ((value: DateRange) => void) | undefined)?.(range)
  }

  const { formatters, dayLabels } = useMemo(() => {
    const month = (date: Date) =>
      date.toLocaleDateString(locale, { month: 'long', year: 'numeric' })
    return {
      formatters: {
        formatCaption: month,
        formatDay: (date: Date) => date.getDate().toLocaleString(locale),
        formatWeekdayName: (date: Date) => weekdayName(date, locale),
      },
      dayLabels: {
        labelGrid: month,
        labelDayButton: (date: Date) => date.toLocaleDateString(locale, { dateStyle: 'full' }),
        labelWeekday: (date: Date) => date.toLocaleDateString(locale, { weekday: 'long' }),
      },
    }
  }, [locale])

  const disabled: Matcher[] = [
    ...(min ? [{ before: toDate(min) }] : []),
    ...(max ? [{ after: toDate(max) }] : []),
    ...(isDayDisabled ? [(date: Date) => isDayDisabled(toDay(date))] : []),
  ]
  const from = first ?? chosen?.from
  const to = first === null ? chosen?.to : undefined
  const end = to ?? (pointed && from && pointed >= from ? pointed : undefined)
  const isRange = mode === 'range'
  const selected = from ? toDate(from) : undefined
  const onSelect = (_: unknown, date: Date) => pick(toDay(date))
  const selection: Pick<PropsRange, 'mode' | 'selected' | 'onSelect'> | PropsSingle = isRange
    ? { mode: 'range', selected: { from: selected, to: to ? toDate(to) : undefined }, onSelect }
    : { mode: 'single', selected, onSelect }

  return (
    <DayPicker
      {...props}
      {...selection}
      month={shown ? toDate(shown) : undefined}
      onMonthChange={(date) => setMonth(toDay(date))}
      startMonth={min ? toDate(min) : undefined}
      endMonth={max ? toDate(max) : undefined}
      numberOfMonths={months}
      // Without a day from the browser, no day is marked as today.
      today={today ? toDate(today) : new Date(0)}
      disabled={disabled}
      modifiers={{
        between: (date) => {
          const day = toDay(date)
          return Boolean(isRange && from && end && day > from && (to ? day < end : day <= end))
        },
        pending: () => Boolean(isRange && !to && from && end && end > from),
        row_start: (date) => date.getDay() === weekStart || date.getDate() === 1,
        row_end: (date) =>
          (date.getDay() + 1) % 7 === weekStart ||
          new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1).getDate() === 1,
      }}
      onDayMouseEnter={(date) => first && setPointed(toDay(date))}
      onDayFocus={(date) => first && setPointed(toDay(date))}
      weekStartsOn={weekStart}
      lang={locale}
      navLayout="around"
      formatters={formatters}
      labels={{
        ...dayLabels,
        labelPrevious: () => labels?.previousMonth ?? 'Previous month',
        labelNext: () => labels?.nextMonth ?? 'Next month',
      }}
      components={components}
      classNames={classNames}
      // Nobody should see the month in which the page was built.
      className={cn(!shown && 'invisible', className)}
    />
  )
}
