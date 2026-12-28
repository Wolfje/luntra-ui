import { Field, FieldDescription, FieldLabel, Input } from '@wolfje/luntra-ui'

const FieldBasic = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel>Team name</FieldLabel>
    <Input defaultValue="Growth" />
    <FieldDescription>Shown on every project.</FieldDescription>
  </Field>
)

export default FieldBasic
