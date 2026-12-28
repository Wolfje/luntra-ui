import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { description, sent } from '../../../test/form'
import { Field, FieldError, FieldLabel } from '../Field/Field'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from './InputGroup'

test('works in a Field, and shows an error', async () => {
  const { container } = render(
    <form>
      <Field name="email" invalid>
        <FieldLabel>Email</FieldLabel>
        <InputGroup>
          <InputGroupAddon>
            <svg aria-hidden="true" />
          </InputGroupAddon>
          <InputGroupInput type="email" defaultValue="sam@example" />
        </InputGroup>
        <FieldError>Add a domain, like example.com.</FieldError>
      </Field>
    </form>,
  )
  const input = screen.getByRole('textbox', { name: 'Email' })
  expect(input.getAttribute('aria-invalid')).toBe('true')
  expect(description(input)).toBe('Add a domain, like example.com.')
  expect(sent()).toEqual([['email', 'sam@example']])
  expect(await axe(container)).toHaveNoViolations()
})

test('a press on text goes to the input, a press on a button does not', async () => {
  const user = userEvent.setup()
  const clear = vi.fn()
  const { container } = render(
    <InputGroup>
      <InputGroupInput aria-label="Search" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>12 results</InputGroupText>
        <InputGroupButton aria-label="Clear search" onClick={clear}>
          <svg aria-hidden="true" />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>,
  )
  const button = screen.getByRole('button', { name: 'Clear search' })
  await user.click(button)
  expect(clear).toHaveBeenCalledOnce()
  expect(document.activeElement).toBe(button)

  await user.click(screen.getByText('12 results'))
  expect(document.activeElement).toBe(screen.getByRole('textbox', { name: 'Search' }))
  expect(await axe(container)).toHaveNoViolations()
})

test('holds a textarea with a row below it', async () => {
  const user = userEvent.setup()
  const { container } = render(
    <InputGroup>
      <InputGroupTextarea aria-label="Comment" />
      <InputGroupAddon align="block-end">
        <InputGroupText>37 / 280</InputGroupText>
      </InputGroupAddon>
    </InputGroup>,
  )
  await user.click(screen.getByText('37 / 280'))
  const comment = screen.getByRole('textbox', { name: 'Comment' })
  expect(document.activeElement).toBe(comment)
  expect(comment.tagName).toBe('TEXTAREA')
  expect(await axe(container)).toHaveNoViolations()
})
