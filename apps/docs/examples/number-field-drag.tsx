import {
  Field,
  FieldDescription,
  FieldLabel,
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldScrubArea,
} from '@wolfje/luntra-ui'

const NumberFieldDragExample = () => (
  <Field className="w-full max-w-60">
    <NumberField defaultValue={80} min={0} max={100} format={{ style: 'unit', unit: 'percent' }}>
      <NumberFieldScrubArea>
        <FieldLabel>Opacity</FieldLabel>
      </NumberFieldScrubArea>
      <NumberFieldGroup>
        <NumberFieldDecrement />
        <NumberFieldInput />
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>
    <FieldDescription>Drag the label to change it.</FieldDescription>
  </Field>
)

export default NumberFieldDragExample
