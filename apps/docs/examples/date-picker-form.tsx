import { Button, Field, FieldError, FieldLabel, Form, Toaster, toast } from '@wolfje/luntra-ui'
import { DatePicker } from '@wolfje/luntra-ui/date-picker'

const DatePickerFormExample = () => (
  <Form onFormSubmit={(values) => toast(`Sent ${values.start}`)} className="w-full max-w-xs">
    <Field name="start">
      <FieldLabel>Start</FieldLabel>
      <DatePicker required min="2026-12-08" />
      <FieldError match="valueMissing">Choose the day you start.</FieldError>
    </Field>
    <Button type="submit" className="justify-self-start">
      Save
    </Button>
    <Toaster />
  </Form>
)

export default DatePickerFormExample
