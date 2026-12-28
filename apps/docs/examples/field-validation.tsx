import { Button, Field, FieldError, FieldLabel, Input } from '@wolfje/luntra-ui'

export default function FieldValidation() {
  return (
    <form className="grid w-full max-w-sm gap-5" onSubmit={(event) => event.preventDefault()}>
      <Field name="email" validationMode="onBlur">
        <FieldLabel>Client email</FieldLabel>
        <Input type="email" required />
        <FieldError match="valueMissing">Fill in the client's email.</FieldError>
        <FieldError match="typeMismatch">Use the form name@example.com.</FieldError>
      </Field>
      <Button type="submit">Invite</Button>
    </form>
  )
}
