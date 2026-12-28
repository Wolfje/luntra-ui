import { Button, Field, FieldError, FieldLabel, Form, Input } from '@wolfje/luntra-ui'
import { useState } from 'react'

/** Stands in for your server. It knows one project already. */
const save = async (name: string): Promise<Record<string, string>> => {
  await new Promise((done) => setTimeout(done, 600))
  return name === 'Aurora' ? { name: 'You already have a project with this name.' } : {}
}

const FormBasicExample = () => {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)

  return (
    <Form
      className="w-full max-w-sm gap-5"
      errors={errors}
      onFormSubmit={async ({ name }) => {
        setSaving(true)
        setErrors(await save(String(name)))
        setSaving(false)
      }}
    >
      <Field name="name">
        <FieldLabel>Project name</FieldLabel>
        <Input required defaultValue="Aurora" />
        <FieldError match="valueMissing">Enter a project name.</FieldError>
        <FieldError match="customError" />
      </Field>
      <Button type="submit" loading={saving}>
        Create project
      </Button>
    </Form>
  )
}

export default FormBasicExample
