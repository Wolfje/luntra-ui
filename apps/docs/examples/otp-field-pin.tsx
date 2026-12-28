import { Field, FieldLabel, OTPField, OTPFieldInput } from '@wolfje/luntra-ui'

const OtpFieldPinExample = () => (
  <Field>
    <FieldLabel>PIN</FieldLabel>
    <OTPField length={4} mask autoComplete="off">
      <OTPFieldInput />
      <OTPFieldInput aria-label="Character 2 of 4" />
      <OTPFieldInput aria-label="Character 3 of 4" />
      <OTPFieldInput aria-label="Character 4 of 4" />
    </OTPField>
  </Field>
)

export default OtpFieldPinExample
