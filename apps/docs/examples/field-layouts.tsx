import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldOptional,
  FieldSeparator,
  FieldSet,
  Input,
} from '@wolfje/luntra-ui'

export default function FieldLayouts() {
  return (
    <FieldSet className="w-full max-w-lg">
      <FieldLegend>New project</FieldLegend>
      <FieldGroup>
        <Field orientation="responsive">
          <FieldContent>
            <FieldLabel>
              Client <FieldOptional>Optional</FieldOptional>
            </FieldLabel>
            <FieldDescription>Used on invoices.</FieldDescription>
          </FieldContent>
          <Input />
        </Field>
        <FieldSeparator />
        <Field orientation="horizontal">
          <FieldLabel>Seats</FieldLabel>
          <Input type="number" defaultValue={4} className="w-24" />
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}
