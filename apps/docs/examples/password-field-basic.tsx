import {
  Field,
  FieldLabel,
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@wolfje/luntra-ui'

const PasswordFieldBasicExample = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel>Password</FieldLabel>
    <PasswordField>
      <PasswordFieldGroup>
        <PasswordFieldInput />
        <PasswordFieldToggle />
      </PasswordFieldGroup>
    </PasswordField>
  </Field>
)

export default PasswordFieldBasicExample
