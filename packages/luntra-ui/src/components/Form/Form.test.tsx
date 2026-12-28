import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { description } from '../../../test/form'
import { Button } from '../Button/Button'
import { Field, FieldError, FieldLabel } from '../Field/Field'
import { Input } from '../Input/Input'
import { Form } from './Form'

const NewProject = ({ save }: { save: (name: string) => Record<string, string> }) => {
  const [errors, setErrors] = useState<Record<string, string>>({})
  return (
    <Form
      aria-label="New project"
      errors={errors}
      onFormSubmit={(values) => setErrors(save(String(values.name)))}
    >
      <Field name="name">
        <FieldLabel>Project name</FieldLabel>
        <Input required />
        <FieldError match="valueMissing">Enter a project name.</FieldError>
        <FieldError match="customError" />
      </Field>
      <Field name="email">
        <FieldLabel>Client email</FieldLabel>
        <Input type="email" />
        <FieldError />
      </Field>
      <Button type="submit">Create project</Button>
    </Form>
  )
}

test('checks its fields before it is sent, and goes to the first error', async () => {
  const user = userEvent.setup()
  const save = vi.fn(() => ({}))
  const { container } = render(<NewProject save={save} />)
  expect(await axe(container)).toHaveNoViolations()

  await user.click(screen.getByRole('button', { name: 'Create project' }))

  const name = screen.getByRole('textbox', { name: 'Project name' })
  expect(save).not.toHaveBeenCalled()
  expect(document.activeElement).toBe(name)
  expect(description(name)).toBe('Enter a project name.')
  expect(await axe(container)).toHaveNoViolations()
})

test("a field with messages of its own shows the server's too, one at a time", async () => {
  const user = userEvent.setup()
  render(<NewProject save={() => ({ name: 'You already have a project with this name.' })} />)
  const name = screen.getByRole('textbox', { name: 'Project name' })
  await user.type(name, 'Aurora')
  await user.click(screen.getByRole('button', { name: 'Create project' }))
  await waitFor(() => expect(description(name)).toBe('You already have a project with this name.'))
  await user.clear(name)
  await waitFor(() => expect(description(name)).toBe('Enter a project name.'))
})

test('puts an error from a server at its field, and goes to it', async () => {
  const user = userEvent.setup()
  render(<NewProject save={() => ({ email: 'This client already has a project.' })} />)
  await user.type(screen.getByRole('textbox', { name: 'Project name' }), 'Aurora')
  await user.click(screen.getByRole('button', { name: 'Create project' }))

  const email = screen.getByRole('textbox', { name: 'Client email' })
  await waitFor(() => expect(document.activeElement).toBe(email))
  expect(email.getAttribute('aria-invalid')).toBe('true')
  expect(description(email)).toBe('This client already has a project.')

  await user.type(email, 'sam@example.com')
  expect(screen.queryByText('This client already has a project.')).toBeNull()
})
