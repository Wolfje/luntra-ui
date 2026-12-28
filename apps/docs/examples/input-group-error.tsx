import {
  Field,
  FieldError,
  FieldLabel,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@wolfje/luntra-ui'
import { CircleAlert, Mail } from 'lucide-react'

const InputGroupErrorExample = () => (
  <Field invalid className="w-full max-w-sm">
    <FieldLabel>Email</FieldLabel>
    <InputGroup>
      <InputGroupAddon>
        <Mail aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupInput type="email" defaultValue="sam@example" />
      <InputGroupAddon align="inline-end">
        <CircleAlert aria-hidden="true" className="text-danger" />
      </InputGroupAddon>
    </InputGroup>
    <FieldError>Add a domain, like example.com.</FieldError>
  </Field>
)

export default InputGroupErrorExample
