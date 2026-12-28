import { Field, FieldDescription, FieldError, FieldLabel, Input } from '@wolfje/luntra-ui'
import { useState } from 'react'

const FieldWithError = () => {
  const [address, setAddress] = useState('acme')
  const error = address.includes('.') ? undefined : 'Add an ending, like acme.com.'

  return (
    <Field invalid={Boolean(error)} className="w-full max-w-sm">
      <FieldLabel>Web address</FieldLabel>
      <Input value={address} onValueChange={setAddress} />
      {error ? (
        <FieldError>{error}</FieldError>
      ) : (
        <FieldDescription>Visitors see this address.</FieldDescription>
      )}
    </Field>
  )
}

export default FieldWithError
