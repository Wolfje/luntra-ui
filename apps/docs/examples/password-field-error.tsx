import {
  Field,
  FieldError,
  FieldLabel,
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@wolfje/luntra-ui'

const PasswordFieldErrorExample = () => (
  <Field invalid className="w-full max-w-sm">
    <FieldLabel>Password</FieldLabel>
    <PasswordField>
      <PasswordFieldGroup>
        <PasswordFieldInput defaultValue="sample" />
        <PasswordFieldToggle />
      </PasswordFieldGroup>
    </PasswordField>
    <FieldError>That password is not right. Try again.</FieldError>
  </Field>
)

export default PasswordFieldErrorExample
