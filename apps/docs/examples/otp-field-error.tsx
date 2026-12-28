import { Field, FieldError, FieldLabel, OTPField, OTPFieldInput } from '@wolfje/luntra-ui'

const OtpFieldErrorExample = () => (
  <div className="grid gap-6">
    <Field invalid>
      <FieldLabel>Code from your email</FieldLabel>
      <OTPField length={4} defaultValue="4279">
        <OTPFieldInput />
        <OTPFieldInput aria-label="Character 2 of 4" />
        <OTPFieldInput aria-label="Character 3 of 4" />
        <OTPFieldInput aria-label="Character 4 of 4" />
      </OTPField>
      <FieldError>That code has expired. Ask for a new one.</FieldError>
    </Field>
    <Field disabled>
      <FieldLabel>Used code</FieldLabel>
      <OTPField length={4} defaultValue="4279">
        <OTPFieldInput />
        <OTPFieldInput aria-label="Character 2 of 4" />
        <OTPFieldInput aria-label="Character 3 of 4" />
        <OTPFieldInput aria-label="Character 4 of 4" />
      </OTPField>
    </Field>
  </div>
)

export default OtpFieldErrorExample
