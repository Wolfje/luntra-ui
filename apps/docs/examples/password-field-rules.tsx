import {
  Field,
  FieldLabel,
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldRule,
  PasswordFieldRules,
  PasswordFieldToggle,
} from '@wolfje/luntra-ui'
import { useState } from 'react'

const PasswordFieldRulesExample = () => {
  const [password, setPassword] = useState('paperboat7')

  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>New password</FieldLabel>
      <PasswordField>
        <PasswordFieldGroup>
          <PasswordFieldInput
            autoComplete="new-password"
            value={password}
            onValueChange={setPassword}
          />
          <PasswordFieldToggle />
        </PasswordFieldGroup>
      </PasswordField>
      <PasswordFieldRules>
        <PasswordFieldRule met={password.length >= 12}>12 characters or more</PasswordFieldRule>
        <PasswordFieldRule met={/[^a-z\s]/i.test(password)}>A number or a symbol</PasswordFieldRule>
      </PasswordFieldRules>
    </Field>
  )
}

export default PasswordFieldRulesExample
