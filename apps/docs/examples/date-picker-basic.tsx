import { Field, FieldLabel } from 'luntra-ui'
import { DatePicker, today } from 'luntra-ui/date-picker'

const DatePickerBasicExample = () => (
  <Field className="w-full max-w-xs">
    <FieldLabel>Due date</FieldLabel>
    <DatePicker
      locale="en-GB"
      defaultValue="2026-12-17"
      presets={[{ label: 'Today', value: today }]}
      showClear
    />
  </Field>
)

export default DatePickerBasicExample
