import { Field, FieldLabel } from '@wolfje/luntra-ui'
import { DatePicker } from '@wolfje/luntra-ui/date-picker'

const DatePickerRangeExample = () => (
  <Field className="w-full max-w-xs">
    <FieldLabel>Holiday</FieldLabel>
    <DatePicker
      mode="range"
      locale="en-GB"
      defaultValue={{ from: '2026-12-22', to: '2026-12-30' }}
      presets={[
        { label: 'This week', value: { from: '2026-12-28', to: '2027-01-03' } },
        { label: 'Next 14 days', value: { from: '2026-12-28', to: '2027-01-10' } },
      ]}
    />
  </Field>
)

export default DatePickerRangeExample
