import {
  Field,
  FieldDescription,
  FieldLabel,
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@wolfje/luntra-ui'

const NumberFieldBasicExample = () => (
  <Field className="w-full max-w-60">
    <FieldLabel>Seats</FieldLabel>
    <NumberField defaultValue={5} min={1} max={50}>
      <NumberFieldGroup>
        <NumberFieldDecrement />
        <NumberFieldInput />
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>
    <FieldDescription>From 1 to 50.</FieldDescription>
  </Field>
)

export default NumberFieldBasicExample
