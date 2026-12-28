import {
  Field,
  FieldDescription,
  FieldLabel,
  OTPField,
  OTPFieldInput,
  OTPFieldSeparator,
} from '@wolfje/luntra-ui'
import { useState } from 'react'

const OtpFieldBasicExample = () => {
  const [sent, setSent] = useState(false)

  return (
    <form
      className="max-md:w-full"
      onSubmit={(event) => {
        event.preventDefault()
        setSent(true)
      }}
    >
      <Field name="code">
        <FieldLabel>Code from your email</FieldLabel>
        <OTPField length={6} autoSubmit onValueChange={() => setSent(false)}>
          <OTPFieldInput />
          <OTPFieldInput aria-label="Character 2 of 6" />
          <OTPFieldInput aria-label="Character 3 of 6" />
          <OTPFieldSeparator />
          <OTPFieldInput aria-label="Character 4 of 6" />
          <OTPFieldInput aria-label="Character 5 of 6" />
          <OTPFieldInput aria-label="Character 6 of 6" />
        </OTPField>
        <FieldDescription aria-live="polite">
          {sent ? 'That is all of it. The code is sent.' : 'Type or paste the 6 digits.'}
        </FieldDescription>
      </Field>
    </form>
  )
}

export default OtpFieldBasicExample
