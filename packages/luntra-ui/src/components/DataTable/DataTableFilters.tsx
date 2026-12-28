'use client'

import type { RowData } from '@tanstack/react-table'
import { useId } from 'react'
import { Checkbox } from '../Checkbox/Checkbox.js'
import { Input } from '../Input/Input.js'
import { InputGroup, InputGroupAddon, InputGroupInput } from '../InputGroup/InputGroup.js'
import type {
  DataTableColumn,
  DataTableFilter,
  DataTableOption,
  DataTableRange,
} from './DataTableColumns.js'

export interface DataTableFilterLabels {
  contains: (column: string) => string
  filterBy: (column: string) => string
  lowest: (column: string) => string
  highest: (column: string) => string
  min: string
  max: string
}

interface DataTableFilterFieldProps<Row extends RowData> {
  column: DataTableColumn<Row>
  options: DataTableOption[]
  value: DataTableFilter | undefined
  onChange: (value: DataTableFilter | undefined) => void
  labels: DataTableFilterLabels
}

const titleClasses = 'pb-2 font-medium text-ui'

/** The fields of one filter: a text field, a list of choices, or two numbers. */
export const DataTableFilterField = <Row extends RowData>({
  column: { header, filter, unit },
  options,
  value,
  onChange,
  labels,
}: DataTableFilterFieldProps<Row>) => {
  const id = useId()

  if (filter === 'options') {
    const picked = Array.isArray(value) ? value : []
    const pick = (option: string, isOn: boolean) =>
      onChange(
        // In the order of the choices, whichever was picked first.
        options
          .map(({ value }) => value)
          .filter((one) => (one === option ? isOn : picked.includes(one))),
      )
    return (
      // biome-ignore lint/a11y/useSemanticElements: a fieldset can't have a grid or a height of its own
      <div role="group" aria-labelledby={id}>
        <p id={id} className={titleClasses}>
          {labels.filterBy(header)}
        </p>
        <div className="-mx-2">
          {options.map(({ value: option, label = option, count }) => (
            // biome-ignore lint/a11y/noLabelWithoutControl: the checkbox is inside it
            <label
              key={option}
              className="flex min-h-9 cursor-pointer items-center gap-2.5 rounded-control px-2 text-ui hover:bg-hover max-md:min-h-12 max-md:text-base"
            >
              <Checkbox
                checked={picked.includes(option)}
                onCheckedChange={(isOn) => pick(option, isOn)}
              />
              <span className="flex-1">{label}</span>
              {count !== undefined && (
                <span aria-hidden="true" className="text-caption text-ink-muted tabular-nums">
                  {count}
                </span>
              )}
            </label>
          ))}
        </div>
      </div>
    )
  }

  if (filter === 'range') {
    const range: DataTableRange = typeof value === 'object' && !Array.isArray(value) ? value : {}
    const ends = [
      { end: 'min', label: labels.lowest(header), placeholder: labels.min },
      { end: 'max', label: labels.highest(header), placeholder: labels.max },
    ] as const
    return (
      // biome-ignore lint/a11y/useSemanticElements: a fieldset can't have a grid or a height of its own
      <div role="group" aria-labelledby={id}>
        <p id={id} className={titleClasses}>
          {labels.filterBy(header)}
        </p>
        <div className="flex gap-2">
          {ends.map(({ end, label, placeholder }) => (
            <InputGroup key={end}>
              {unit && <InputGroupAddon>{unit}</InputGroupAddon>}
              <InputGroupInput
                type="number"
                inputMode="decimal"
                step="any"
                aria-label={label}
                placeholder={placeholder}
                value={range[end] ?? ''}
                onChange={({ currentTarget: { value } }) =>
                  onChange({ ...range, [end]: value === '' ? undefined : Number(value) })
                }
                className="w-0 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
              />
            </InputGroup>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div>
      <label htmlFor={id} className={`block ${titleClasses}`}>
        {labels.contains(header)}
      </label>
      <Input
        id={id}
        autoComplete="off"
        value={typeof value === 'string' ? value : ''}
        onChange={({ currentTarget }) => onChange(currentTarget.value)}
      />
    </div>
  )
}
