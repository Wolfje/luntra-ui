import { Checkbox, Field, FieldItem, FieldLabel } from '@wolfje/luntra-ui'

const CheckboxDisabledExample = () => (
  <div className="grid gap-3">
    <Field disabled>
      <FieldItem>
        <Checkbox defaultChecked />
        <FieldLabel>Locked on</FieldLabel>
      </FieldItem>
    </Field>
    <Field disabled>
      <FieldItem>
        <Checkbox />
        <FieldLabel>Locked off</FieldLabel>
      </FieldItem>
    </Field>
  </div>
)

export default CheckboxDisabledExample
