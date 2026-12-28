import { Field, FieldLabel, Switch } from '@wolfje/luntra-ui'

const SwitchDisabledExample = () => (
  <div className="grid w-full max-w-sm gap-4">
    <Field orientation="horizontal" disabled>
      <FieldLabel>Email alerts</FieldLabel>
      <Switch defaultChecked />
    </Field>
    <Field orientation="horizontal" disabled>
      <FieldLabel>Beta features</FieldLabel>
      <Switch />
    </Field>
  </div>
)

export default SwitchDisabledExample
