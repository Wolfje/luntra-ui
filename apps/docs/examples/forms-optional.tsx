import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldOptional,
  Input,
} from '@wolfje/luntra-ui'

const FormsOptionalExample = () => (
  <FieldGroup className="w-full max-w-sm">
    <Field>
      <FieldLabel>Email</FieldLabel>
      <Input type="email" required autoComplete="email" />
    </Field>
    <Field>
      <FieldLabel>
        Phone <FieldOptional>Optional</FieldOptional>
      </FieldLabel>
      <Input type="tel" autoComplete="tel" />
      <FieldDescription>Only if something is wrong with your order.</FieldDescription>
    </Field>
  </FieldGroup>
)

export default FormsOptionalExample
