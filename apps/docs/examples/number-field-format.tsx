import {
  Field,
  FieldLabel,
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@wolfje/luntra-ui'

const NumberFieldFormatExample = () => (
  <Field className="w-full max-w-60">
    <FieldLabel>Price per seat</FieldLabel>
    <NumberField
      defaultValue={24}
      min={0}
      max={500}
      step={0.5}
      format={{ style: 'currency', currency: 'EUR' }}
    >
      <NumberFieldGroup>
        <NumberFieldDecrement />
        <NumberFieldInput />
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>
  </Field>
)

export default NumberFieldFormatExample
