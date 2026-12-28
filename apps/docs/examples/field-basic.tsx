import { Field, FieldDescription, FieldLabel, Input } from '@wolfje/luntra-ui'

export default function FieldBasic() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Team name</FieldLabel>
      <Input defaultValue="Growth" />
      <FieldDescription>Shown on every project.</FieldDescription>
    </Field>
  )
}
