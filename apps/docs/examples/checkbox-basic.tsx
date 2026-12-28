import { Checkbox, Field, FieldItem, FieldLabel } from 'luntra-ui'

const CheckboxBasicExample = () => (
  <Field>
    <FieldItem>
      <Checkbox defaultChecked />
      <FieldLabel>Send me a copy</FieldLabel>
    </FieldItem>
  </Field>
)

export default CheckboxBasicExample
