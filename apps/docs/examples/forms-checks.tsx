import { Button, Field, FieldError, FieldLabel, Form, Input } from '@wolfje/luntra-ui'

const FormsChecksExample = () => (
  <Form className="w-full max-w-sm gap-5" validationMode="onBlur">
    <Field name="email">
      <FieldLabel>Email</FieldLabel>
      <Input type="email" required autoComplete="email" />
      <FieldError match="valueMissing">Enter your email.</FieldError>
      <FieldError match="typeMismatch">Use the form name@example.com.</FieldError>
    </Field>
    <Field
      name="handle"
      validate={(value) => (String(value).includes(' ') ? 'Take out the spaces.' : null)}
    >
      <FieldLabel>User name</FieldLabel>
      <Input required autoComplete="username" />
      <FieldError match="valueMissing">Choose a user name.</FieldError>
      <FieldError match="customError" />
    </Field>
    <Button type="submit">Check</Button>
  </Form>
)

export default FormsChecksExample
