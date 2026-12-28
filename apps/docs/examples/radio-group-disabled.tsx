import {
  Field,
  FieldItem,
  FieldLabel,
  FieldLegend,
  FieldSet,
  RadioGroup,
  RadioGroupItem,
} from '@wolfje/luntra-ui'

const RadioGroupDisabledExample = () => (
  <Field name="billing" disabled>
    <FieldSet render={<RadioGroup defaultValue="monthly" />}>
      <FieldLegend variant="label">Billing</FieldLegend>
      <FieldItem>
        <RadioGroupItem value="monthly" />
        <FieldLabel>Monthly</FieldLabel>
      </FieldItem>
      <FieldItem>
        <RadioGroupItem value="yearly" />
        <FieldLabel>Yearly</FieldLabel>
      </FieldItem>
    </FieldSet>
  </Field>
)

export default RadioGroupDisabledExample
