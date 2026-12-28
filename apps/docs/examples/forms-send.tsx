import {
  Button,
  Checkbox,
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  Field,
  FieldError,
  FieldItem,
  FieldLabel,
  FieldOptional,
  Form,
  Input,
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@wolfje/luntra-ui'
import { useState } from 'react'

const roles = [
  { value: 'viewer', label: 'Viewer' },
  { value: 'editor', label: 'Editor' },
]
const teams = ['Design', 'Mobile', 'Research', 'Support']

type Values = Record<string, unknown>

/** Stands in for your server. It refuses one address. */
const invite = async (values: Values): Promise<Record<string, string>> => {
  await new Promise((done) => setTimeout(done, 600))
  return values.email === 'sam@example.com' ? { email: 'Sam is already in the workspace.' } : {}
}

const FormsSendExample = () => {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sending, setSending] = useState(false)
  const [message, setMessage] = useState('')

  const send = async (values: Values) => {
    setSending(true)
    setMessage('')
    const found = await invite(values)
    setErrors(found)
    setSending(false)
    if (Object.keys(found).length === 0) setMessage(`We sent an invite to ${values.email}.`)
  }

  return (
    <Form className="w-full max-w-sm gap-5" errors={errors} onFormSubmit={send}>
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input type="email" required defaultValue="sam@example.com" />
        <FieldError match="valueMissing">Enter an email.</FieldError>
        <FieldError match="typeMismatch">Use the form name@example.com.</FieldError>
        <FieldError match="customError" />
      </Field>
      <Field name="role">
        <FieldLabel>Role</FieldLabel>
        <Select items={roles} required>
          <SelectTrigger>
            <SelectValue placeholder="Choose one" />
          </SelectTrigger>
          <SelectContent>
            {roles.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <FieldError match="valueMissing">Choose a role.</FieldError>
      </Field>
      <Field name="team">
        <FieldLabel>
          Team <FieldOptional>Optional</FieldOptional>
        </FieldLabel>
        <Combobox items={teams}>
          <ComboboxInput placeholder="Find a team" />
          <ComboboxContent>
            <ComboboxEmpty />
            <ComboboxList>
              {(team: string) => (
                <ComboboxItem key={team} value={team}>
                  {team}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Field>
      <Field name="days">
        <FieldLabel>Days the invite is valid</FieldLabel>
        <NumberField defaultValue={7} min={1} max={30}>
          <NumberFieldGroup>
            <NumberFieldDecrement />
            <NumberFieldInput />
            <NumberFieldIncrement />
          </NumberFieldGroup>
        </NumberField>
      </Field>
      <Field name="notify">
        <FieldItem>
          <Checkbox defaultChecked />
          <FieldLabel>Tell me when they join</FieldLabel>
        </FieldItem>
      </Field>
      <Button type="submit" loading={sending}>
        Send invite
      </Button>
      <p role="status" className="text-success text-ui empty:sr-only">
        {message}
      </p>
    </Form>
  )
}

export default FormsSendExample
