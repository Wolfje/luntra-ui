import {
  Button,
  Card,
  CardContent,
  Field,
  FieldChoice,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldOptional,
  FieldSeparator,
  FieldSet,
  Form,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  NativeSelect,
  NativeSelectOption,
  RadioGroup,
  RadioGroupItem,
  Switch,
  Textarea,
} from '@wolfje/luntra-ui'
import { Mail } from 'lucide-react'
import { useState } from 'react'

const people = ['Ada Moss', 'Jonas Kerr', 'Lena Voss', 'Rosa Tan']

const checkName = (value: unknown) => {
  const name = String(value ?? '').trim()
  if (!name) return 'Enter a project name.'
  return name.length > 40 ? `Shorten the name by ${name.length - 40}.` : null
}

const checkEmail = (value: unknown) => {
  const email = String(value ?? '').trim()
  if (!email) return 'Enter the client’s email.'
  if (!email.includes('@')) return 'Add an @ and a domain, like sam@example.com.'
  return /@[^@\s]+\.[^@\s]+$/.test(email) ? null : 'Add a full domain, like example.com.'
}

const FormCompleteExample = () => {
  const [created, setCreated] = useState('')

  return (
    <Card className="w-full max-w-xl">
      <CardContent>
        <Form
          aria-label="New project"
          onFormSubmit={({ name }) => setCreated(String(name))}
          onReset={() => setCreated('')}
        >
          <FieldSet>
            <FieldLegend>New project</FieldLegend>
            <p className="text-caption text-ink-muted">You can change all of this later.</p>
            <FieldGroup>
              <Field name="name" validate={checkName}>
                <FieldLabel>Project name</FieldLabel>
                <Input autoComplete="off" />
                <FieldDescription className="data-invalid:hidden">
                  Up to 40 characters.
                </FieldDescription>
                <FieldError />
              </Field>
              <Field name="email" validate={checkEmail}>
                <FieldLabel>Client email</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <Mail aria-hidden="true" />
                  </InputGroupAddon>
                  <InputGroupInput type="email" autoComplete="off" />
                </InputGroup>
                <FieldDescription className="data-invalid:hidden">
                  We send the client a link to follow progress.
                </FieldDescription>
                <FieldError />
              </Field>
              <div className="grid grid-cols-2 items-start gap-5 max-md:grid-cols-1">
                <Field name="owner">
                  <FieldLabel>Owner</FieldLabel>
                  <NativeSelect>
                    {people.map((person) => (
                      <NativeSelectOption key={person}>{person}</NativeSelectOption>
                    ))}
                  </NativeSelect>
                </Field>
                <Field name="budget">
                  <FieldLabel>
                    Budget <FieldOptional>Optional</FieldOptional>
                  </FieldLabel>
                  <InputGroup>
                    <InputGroupAddon>
                      <InputGroupText>£</InputGroupText>
                    </InputGroupAddon>
                    <InputGroupInput inputMode="numeric" autoComplete="off" />
                  </InputGroup>
                </Field>
              </div>
              <Field name="brief">
                <FieldLabel>
                  Brief <FieldOptional>Optional</FieldOptional>
                </FieldLabel>
                <Textarea />
                <FieldDescription>
                  One or two sentences on what success looks like.
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldSet>
          <Field name="access">
            <FieldSet render={<RadioGroup defaultValue="team" />}>
              <FieldLegend variant="label">Who can see it</FieldLegend>
              <div className="grid grid-cols-2 gap-3 max-md:grid-cols-1">
                <FieldChoice>
                  <RadioGroupItem value="team" />
                  <FieldContent>
                    <FieldLabel>Team</FieldLabel>
                    <FieldDescription>Everyone in the workspace.</FieldDescription>
                  </FieldContent>
                </FieldChoice>
                <FieldChoice>
                  <RadioGroupItem value="private" />
                  <FieldContent>
                    <FieldLabel>Private</FieldLabel>
                    <FieldDescription>Only people you invite.</FieldDescription>
                  </FieldContent>
                </FieldChoice>
              </div>
            </FieldSet>
          </Field>
          <FieldSeparator />
          <FieldGroup>
            <Field name="changes" orientation="horizontal">
              <FieldContent>
                <FieldLabel>Email me about changes</FieldLabel>
                <FieldDescription>At most one email a day.</FieldDescription>
              </FieldContent>
              <Switch defaultChecked />
            </Field>
            <Field name="summary" orientation="horizontal">
              <FieldContent>
                <FieldLabel>Weekly summary</FieldLabel>
                <FieldDescription>Every Monday morning.</FieldDescription>
              </FieldContent>
              <Switch />
            </Field>
          </FieldGroup>
          <div className="grid gap-3">
            <p role="status" className="text-success text-ui empty:sr-only">
              {created && `${created} is ready. This is a sample, so nothing was saved.`}
            </p>
            <div className="flex justify-end gap-3 max-md:grid max-md:justify-stretch">
              <Button type="reset" variant="ghost" className="max-md:order-last">
                Cancel
              </Button>
              <Button type="submit">Create project</Button>
            </div>
          </div>
        </Form>
      </CardContent>
    </Card>
  )
}

export default FormCompleteExample
