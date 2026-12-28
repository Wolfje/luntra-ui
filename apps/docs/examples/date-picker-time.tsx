import { Field, FieldDescription, FieldLabel } from '@wolfje/luntra-ui'
import { DatePicker } from '@wolfje/luntra-ui/date-picker'

const DatePickerTimeExample = () => (
  <Field className="w-full max-w-xs">
    <FieldLabel>Publish on</FieldLabel>
    <DatePicker mode="datetime" locale="en-GB" defaultValue="2026-12-29T09:30" />
    <FieldDescription>In the time of your office.</FieldDescription>
  </Field>
)

export default DatePickerTimeExample
