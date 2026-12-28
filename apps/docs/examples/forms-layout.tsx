import { Field, FieldGroup, FieldLabel, FieldLegend, FieldSet, Input } from '@wolfje/luntra-ui'

const FormsLayoutExample = () => (
  <FieldSet className="w-full max-w-lg">
    <FieldLegend>Invoice</FieldLegend>
    <FieldGroup>
      <Field>
        <FieldLabel>Company</FieldLabel>
        <Input autoComplete="organization" />
      </Field>
      <div className="grid grid-cols-[1fr_2fr] gap-5 max-md:grid-cols-1">
        <Field>
          <FieldLabel>Postcode</FieldLabel>
          <Input autoComplete="postal-code" />
        </Field>
        <Field>
          <FieldLabel>City</FieldLabel>
          <Input autoComplete="address-level2" />
        </Field>
      </div>
    </FieldGroup>
  </FieldSet>
)

export default FormsLayoutExample
