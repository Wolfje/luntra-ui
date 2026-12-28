import {
  Field,
  FieldError,
  FieldLabel,
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@wolfje/luntra-ui'

const NumberFieldErrorExample = () => (
  <div className="grid w-full max-w-60 gap-5">
    <Field invalid>
      <FieldLabel>Discount</FieldLabel>
      <NumberField defaultValue={60} min={0} max={100} step={5}>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <FieldError>The most you can give is 50%.</FieldError>
    </Field>
    <Field disabled>
      <FieldLabel>Storage in GB</FieldLabel>
      <NumberField defaultValue={20}>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
    </Field>
  </div>
)

export default NumberFieldErrorExample
