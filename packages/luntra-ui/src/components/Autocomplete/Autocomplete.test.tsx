import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { sent } from '../../../test/form'
import { Field, FieldLabel } from '../Field/Field'
import { InputGroupAddon } from '../InputGroup/InputGroup'
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from './Autocomplete'

const inPage = { rules: { region: { enabled: false } } }

const JobTitle = () => (
  <form>
    <Field name="title">
      <FieldLabel>Job title</FieldLabel>
      <Autocomplete items={['Designer', 'Design lead', 'Writer']}>
        <AutocompleteInput>
          <InputGroupAddon>
            <svg aria-hidden="true" />
          </InputGroupAddon>
        </AutocompleteInput>
        <AutocompleteContent>
          <AutocompleteList>
            {(title: string) => (
              <AutocompleteItem key={title} value={title}>
                {title}
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
    </Field>
  </form>
)

test('keeps text that is not in the list', async () => {
  const user = userEvent.setup()
  render(<JobTitle />)
  await user.type(screen.getByRole('combobox', { name: 'Job title' }), 'Astronaut')
  await user.tab()
  expect(sent()).toEqual([['title', 'Astronaut']])
  expect(screen.queryByRole('option')).toBeNull()
  expect(await axe(document.body, inPage)).toHaveNoViolations()
})

test('marks what matches, and arrow keys fill in a suggestion', async () => {
  const user = userEvent.setup()
  render(<JobTitle />)
  const input = screen.getByRole<HTMLInputElement>('combobox', { name: 'Job title' })
  await user.type(input, 'sign')
  await screen.findByRole('listbox')
  const marks = () => [...document.querySelectorAll('mark')].map((mark) => mark.textContent)
  expect(marks()).toEqual(['sign', 'sign'])
  expect(await axe(document.body, inPage)).toHaveNoViolations()

  await user.keyboard('{ArrowDown}')
  await waitFor(() => expect(input.value).toBe('Designer'))
  expect(marks()).toEqual(['sign', 'sign'])
  await user.keyboard('{Enter}')
  expect(sent()).toEqual([['title', 'Designer']])
  await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
})
