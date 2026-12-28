import { Field, FieldContent, FieldDescription, FieldLabel, Switch } from '@wolfje/luntra-ui'

const SwitchBasicExample = () => (
  <Field orientation="horizontal" className="w-full max-w-sm">
    <FieldContent>
      <FieldLabel>Two-step sign-in</FieldLabel>
      <FieldDescription>Ask for a code on new devices.</FieldDescription>
    </FieldContent>
    <Switch defaultChecked />
  </Field>
)

export default SwitchBasicExample
