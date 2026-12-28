'use client'

import { Field as BaseField } from '@base-ui/react/field'
import { Calendar as CalendarIcon, ChevronDown, Clock } from 'lucide-react'
import {
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
  useId,
  useRef,
  useState,
} from 'react'
import { cn } from '../../lib/cn.js'
import { toDate, usePageLanguage } from '../../lib/dates.js'
import { useSmallScreen } from '../../lib/use-small-screen.js'
import { Button } from '../Button/Button.js'
import {
  Calendar,
  type CalendarBaseProps,
  type CalendarLabels,
  type DateRange,
} from '../Calendar/Calendar.js'
import { InputGroup, InputGroupAddon, InputGroupInput } from '../InputGroup/InputGroup.js'
import { Label } from '../Label/Label.js'
import { Popover, PopoverContent, PopoverTrigger } from '../Popover/Popover.js'
import { Sheet, SheetBody, SheetContent, SheetTrigger } from '../Sheet/Sheet.js'

export interface DatePickerLabels extends CalendarLabels {
  /** The name of the time field. */
  time: string
  /** The button that empties the field. */
  clear: string
  /** The button that closes the sheet on small screens, once people have picked a day and a time. */
  done: string
}

export interface DatePickerPreset<Value> {
  label: ReactNode
  /** The value, or a function that works it out when someone presses the button. */
  value: Value | (() => Value)
}

interface DatePickerBaseProps<Value>
  extends Omit<
      CalendarBaseProps,
      'labels' | 'id' | 'className' | 'aria-label' | 'aria-labelledby' | 'autoFocus'
    >,
    Pick<ComponentProps<'button'>, 'id' | 'className' | 'aria-label'> {
  value?: Value | null
  defaultValue?: Value | null
  /** Runs with `null` when someone empties the field. */
  onValueChange?: (value: Value | null) => void
  /** Shown while nothing is picked. */
  placeholder?: string
  /** Its name in a form. A Field sets it too. */
  name?: string
  required?: boolean
  disabled?: boolean
  /** Buttons under the calendar that pick a value at once, such as Today. */
  presets?: DatePickerPreset<Value>[]
  /** Adds a button that empties the field. */
  showClear?: boolean
  /** Its words in another language. */
  labels?: Partial<DatePickerLabels>
}

export type DatePickerProps =
  | (DatePickerBaseProps<string> & {
      /** A day, a day with a time, or a first and a last day. */
      mode?: 'single'
    })
  | (DatePickerBaseProps<string> & {
      mode: 'datetime'
      /** The time that goes with a day until someone sets another. */
      defaultTime?: string
    })
  | (DatePickerBaseProps<DateRange> & { mode: 'range' })

type Value = string | DateRange

/** What a form sends: a range is `2026-12-22/2026-12-30`, as in ISO 8601. */
const toFormValue = (value: Value | null) =>
  value === null ? '' : typeof value === 'string' ? value : `${value.from}/${value.to}`

const toTime = (minutes: number) =>
  [Math.floor(minutes / 60), minutes % 60].map((part) => String(part).padStart(2, '0')).join(':')

/** `14:30` in the clock of a language, such as `2:30 PM`. */
const writeTime = (time: string, locale: string) => {
  const [hours, minutes] = time.split(':').map(Number)
  return new Date(2000, 0, 1, hours, minutes).toLocaleTimeString(locale, { timeStyle: 'short' })
}

/** Reads what people type, such as `9`, `930`, `9.30` or `9:30 pm`. */
const readTime = (text: string) => {
  const match = text.trim().match(/^(\d{1,2})(?:[:.\s]?(\d{2}))?\s*(a|p)?\.?(?:m\.?)?$/i)
  if (!match) return undefined
  const [, hourText, minuteText = '0', half] = match
  const hour = Number(hourText)
  const minute = Number(minuteText)
  if (minute > 59 || hour > (half ? 12 : 23) || (half && hour === 0)) return undefined
  const isAfternoon = half?.toLowerCase() === 'p'
  return toTime((half ? (hour % 12) + (isAfternoon ? 12 : 0) : hour) * 60 + minute)
}

const TimeInput = ({
  value,
  onValueChange,
  locale,
  ...props
}: {
  id: string
  value: string
  onValueChange: (time: string) => void
  locale: string
}) => {
  // What people are typing. Nothing while the field shows the time itself.
  const [text, setText] = useState<string>()

  const apply = () => {
    const time = text === undefined ? undefined : readTime(text)
    if (time && time !== value) onValueChange(time)
    setText(undefined)
    return time ?? value
  }
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      apply()
    }
    const step = { ArrowUp: 15, ArrowDown: -15 }[event.key]
    if (!step) return
    event.preventDefault()
    const [hours = 0, minutes = 0] = apply().split(':').map(Number)
    onValueChange(toTime((hours * 60 + minutes + step + 24 * 60) % (24 * 60)))
  }

  return (
    // Its own field, so that it doesn't take the name and the error of the Field around the picker.
    <BaseField.Root className="contents">
      <InputGroup className="w-32 max-md:w-40">
        <InputGroupAddon>
          <Clock aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupInput
          {...props}
          autoComplete="off"
          value={text ?? writeTime(value, locale)}
          onChange={(event) => setText(event.target.value)}
          onBlur={apply}
          onKeyDown={onKeyDown}
          className="px-2"
        />
      </InputGroup>
    </BaseField.Root>
  )
}

/** The part of a field that opens a calendar, for a day, a day with a time, or a range. */
export const DatePicker = (props: DatePickerProps) => {
  const {
    mode = 'single',
    value: valueProp,
    defaultValue,
    onValueChange,
    placeholder = 'Choose a date',
    name,
    required,
    disabled,
    presets,
    showClear,
    labels,
    locale: localeProp,
    id: idProp,
    className,
    'aria-label': ariaLabel,
    ...calendarProps
  } = props as DatePickerBaseProps<Value> & { mode?: DatePickerProps['mode']; defaultTime?: string }
  const { defaultTime = '09:00', ...calendar } = calendarProps

  const pageLanguage = usePageLanguage()
  const locale = localeProp ?? pageLanguage
  const isSmall = useSmallScreen()
  const trigger = useRef<HTMLButtonElement>(null)
  const hidden = useRef<HTMLInputElement>(null)
  const ownId = useId()
  const [open, setOpen] = useState(false)

  const [ownValue, setOwnValue] = useState(defaultValue)
  const value = (valueProp === undefined ? ownValue : valueProp) ?? null
  const setValue = (next: Value | null) => {
    setOwnValue(next)
    onValueChange?.(next)
  }

  // Without a day there is no value yet, so the time waits here.
  const [ownTime, setOwnTime] = useState(defaultTime)
  const day = typeof value === 'string' ? value.slice(0, 10) : undefined
  const time = (typeof value === 'string' && value.slice(11, 16)) || ownTime

  const pickDay = (next: string) => {
    setValue(mode === 'datetime' ? `${next}T${time}` : next)
    if (mode === 'single') setOpen(false)
  }

  const format = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
  const text =
    value === null
      ? undefined
      : typeof value !== 'string'
        ? format.formatRange(toDate(value.from), toDate(value.to))
        : mode === 'datetime'
          ? `${format.format(toDate(value))}, ${writeTime(time, locale)}`
          : format.format(toDate(value))

  const footerButton = 'max-md:flex-1'
  const panel = (
    <div className="grid gap-3">
      {mode === 'range' ? (
        <Calendar
          {...calendar}
          mode="range"
          locale={localeProp}
          labels={labels}
          value={typeof value === 'string' ? null : value}
          onValueChange={(range) => {
            setValue(range)
            setOpen(false)
          }}
        />
      ) : (
        <Calendar
          {...calendar}
          locale={localeProp}
          labels={labels}
          value={day ?? null}
          onValueChange={pickDay}
        />
      )}
      {mode === 'datetime' && (
        <div className="flex items-center gap-2 border-line border-t pt-3">
          <Label htmlFor={`${ownId}-time`} className="flex-1">
            {labels?.time ?? 'Time'}
          </Label>
          <TimeInput
            id={`${ownId}-time`}
            locale={locale}
            value={time}
            onValueChange={(next) => {
              setOwnTime(next)
              if (day) setValue(`${day}T${next}`)
            }}
          />
        </div>
      )}
      {(presets || showClear || mode === 'datetime') && (
        <div
          className={cn(
            'flex flex-wrap items-center gap-2',
            mode === 'datetime'
              ? !presets && !showClear && 'md:hidden'
              : 'border-line border-t pt-3',
          )}
        >
          {presets?.map((preset, index) => (
            <Button
              // biome-ignore lint/suspicious/noArrayIndexKey: presets don't move
              key={index}
              variant="outline"
              size="sm"
              className={footerButton}
              onClick={() => {
                setValue(typeof preset.value === 'function' ? preset.value() : preset.value)
                setOpen(false)
              }}
            >
              {preset.label}
            </Button>
          ))}
          {showClear && (
            <Button
              variant="ghost"
              size="sm"
              className={footerButton}
              onClick={() => {
                setValue(null)
                setOpen(false)
              }}
            >
              {labels?.clear ?? 'Clear'}
            </Button>
          )}
          {mode === 'datetime' && (
            <Button size="sm" className="flex-1 md:hidden" onClick={() => setOpen(false)}>
              {labels?.done ?? 'Done'}
            </Button>
          )}
        </div>
      )}
    </div>
  )

  return (
    <BaseField.Control
      ref={hidden}
      id={idProp}
      name={name}
      disabled={disabled}
      required={required}
      value={toFormValue(value)}
      aria-label={ariaLabel}
      // The Field gives its name, errors and state to an input. That one only holds the value for
      // forms, and the button that people use takes over what screen readers need.
      render={(
        {
          id,
          'aria-label': label,
          'aria-labelledby': labelledBy,
          'aria-describedby': describedBy,
          'aria-invalid': invalid,
          onFocus,
          onBlur,
          ...input
        },
        { disabled: isDisabled },
      ) => {
        const nameId = labelledBy ?? (label ? id : undefined)
        const button = (
          <button
            ref={trigger}
            type="button"
            id={id}
            disabled={isDisabled}
            aria-label={label}
            aria-labelledby={nameId && `${nameId} ${ownId}-value`}
            aria-describedby={describedBy}
            aria-invalid={invalid}
            onFocus={onFocus}
            onBlur={(event) => {
              // Moving into the calendar isn't leaving the field.
              if (open || !hidden.current) return
              onBlur?.(Object.create(event, { currentTarget: { value: hidden.current } }))
            }}
            className={cn(
              'flex h-10 w-full min-w-0 cursor-pointer items-center gap-2 rounded-control border border-line-strong bg-surface px-3 text-start font-normal text-ink text-ui focus-visible:outline-2 focus-visible:outline-focus disabled:cursor-default disabled:border-line disabled:bg-sunken disabled:text-ink-muted aria-invalid:border-danger max-md:h-12 max-md:text-base',
              className,
            )}
          >
            <CalendarIcon aria-hidden="true" className="size-4 shrink-0 text-ink-muted" />
            <span
              id={`${ownId}-value`}
              // A server can write the same day with other spaces than the browser.
              suppressHydrationWarning
              className={cn('min-w-0 flex-1 truncate', text === undefined && 'text-ink-muted')}
            >
              {text ?? placeholder}
            </span>
            <ChevronDown aria-hidden="true" className="size-4 shrink-0" />
          </button>
        )
        const popup = {
          'aria-labelledby': labelledBy,
          'aria-label': labelledBy ? undefined : (label ?? placeholder),
          // The chosen day, or else the first that people can pick.
          initialFocus: () =>
            document.querySelector<HTMLElement>(`[data-date-picker="${ownId}"] td [tabindex="0"]`),
        }
        return (
          <div className="relative w-full min-w-0">
            <input
              {...input}
              type="text"
              onChange={() => {}}
              tabIndex={-1}
              aria-hidden="true"
              onFocus={() => trigger.current?.focus()}
              className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-px w-full opacity-0"
            />
            {isSmall ? (
              <Sheet side="bottom" open={open} onOpenChange={setOpen}>
                <SheetTrigger render={button} />
                <SheetContent {...popup}>
                  <SheetBody data-date-picker={ownId}>{panel}</SheetBody>
                </SheetContent>
              </Sheet>
            ) : (
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger render={button} />
                <PopoverContent {...popup} align="start" sideOffset={6} className="w-fit">
                  <div data-date-picker={ownId}>{panel}</div>
                </PopoverContent>
              </Popover>
            )}
          </div>
        )
      }}
    />
  )
}
