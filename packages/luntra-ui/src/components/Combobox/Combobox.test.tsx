import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { description, sent } from '../../../test/form'
import { Button } from '../Button/Button'
import { Field, FieldError, FieldLabel } from '../Field/Field'
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxClear,
  ComboboxCollection,
  ComboboxContent,
  ComboboxCreate,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSearch,
  ComboboxTrigger,
  ComboboxValue,
} from './Combobox'

const inPage = { rules: { region: { enabled: false } } }
const options = () => screen.queryAllByRole('option').map((option) => option.textContent)

const Owner = ({ error }: { error?: string }) => (
  <form>
    <Field name="owner" invalid={Boolean(error)}>
      <FieldLabel>Owner</FieldLabel>
      <Combobox items={['Ada Moss', 'Jonas Kerr', 'Lena Voss']}>
        <ComboboxInput placeholder="Find a person" />
        <ComboboxContent>
          <ComboboxEmpty />
          <ComboboxList>
            {(person: string) => (
              <ComboboxItem key={person} value={person}>
                {person}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <FieldError>{error}</FieldError>
    </Field>
  </form>
)

test('filters while people type, and sends the choice', async () => {
  const user = userEvent.setup()
  render(<Owner />)
  const input = screen.getByRole<HTMLInputElement>('combobox', { name: 'Owner' })
  expect(await axe(document.body, inPage)).toHaveNoViolations()

  await user.type(input, 'o')
  await screen.findByRole('listbox')
  expect(options()).toEqual(['Ada Moss', 'Jonas Kerr', 'Lena Voss'])
  await user.type(input, 'n')
  expect(options()).toEqual(['Jonas Kerr'])
  expect(await axe(document.body, inPage)).toHaveNoViolations()

  await user.keyboard('{ArrowDown}{Enter}')
  expect(input.value).toBe('Jonas Kerr')
  expect(sent()).toEqual([['owner', 'Jonas Kerr']])

  await user.click(screen.getByRole('button', { name: 'Clear' }))
  expect(input.value).toBe('')
})

test('says when nothing matches, and the button shows every option', async () => {
  const user = userEvent.setup()
  render(<Owner />)
  await user.type(screen.getByRole('combobox', { name: 'Owner' }), 'zz')
  expect(await screen.findByText('Nothing matches. Try another word.')).toBeDefined()
  await user.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByText(/Nothing matches/)).toBeNull())

  await user.click(screen.getByRole('button', { name: 'Show options' }))
  await waitFor(() => expect(options()).toHaveLength(3))
})

test('shows an error', async () => {
  render(<Owner error="Choose an owner." />)
  const input = screen.getByRole('combobox', { name: 'Owner' })
  expect(input.getAttribute('aria-invalid')).toBe('true')
  expect(description(input)).toBe('Choose an owner.')
  expect(await axe(document.body, inPage)).toHaveNoViolations()
})

const Labels = () => {
  const [labels, setLabels] = useState(['Design', 'Mobile', 'Research'])
  const [value, setValue] = useState(['Design'])
  return (
    <form>
      <Field name="labels">
        <FieldLabel>Labels</FieldLabel>
        <Combobox
          multiple
          items={labels}
          value={value}
          onValueChange={setValue}
          onCreate={(label) => {
            setLabels([...labels, label])
            setValue([...value, label])
          }}
        >
          <ComboboxChips>
            <ComboboxValue>
              {(chosen: string[]) =>
                chosen.map((label) => <ComboboxChip key={label}>{label}</ComboboxChip>)
              }
            </ComboboxValue>
            <ComboboxChipsInput />
          </ComboboxChips>
          <ComboboxContent>
            <ComboboxEmpty />
            <ComboboxList>
              {(label: string) => (
                <ComboboxItem key={label} value={label}>
                  {label}
                </ComboboxItem>
              )}
            </ComboboxList>
            <ComboboxCreate />
          </ComboboxContent>
        </Combobox>
      </Field>
    </form>
  )
}

test('shows several choices as chips, which Backspace and a button take away', async () => {
  const user = userEvent.setup()
  render(<Labels />)
  const input = screen.getByRole<HTMLInputElement>('combobox', { name: 'Labels' })
  await user.click(input)
  await user.click(await screen.findByRole('option', { name: 'Mobile' }))
  expect(sent()).toEqual([
    ['labels', 'Design'],
    ['labels', 'Mobile'],
  ])
  expect(await axe(document.body, inPage)).toHaveNoViolations()

  await user.keyboard('{Escape}')
  await user.click(await screen.findByRole('button', { name: 'Remove Design' }))
  expect(sent()).toEqual([['labels', 'Mobile']])
  await user.click(input)
  await user.keyboard('{Backspace}')
  expect(sent()).toEqual([])
})

test('adds what people typed with Enter or a press, but not a name that exists', async () => {
  const user = userEvent.setup()
  render(<Labels />)
  const input = screen.getByRole<HTMLInputElement>('combobox', { name: 'Labels' })

  await user.type(input, 'research')
  await screen.findByRole('option', { name: 'Research' })
  expect(screen.queryByRole('button', { name: /^Add/ })).toBeNull()

  await user.clear(input)
  await user.type(input, 'Des{Enter}')
  expect(input.value).toBe('')
  expect(sent()).toEqual([
    ['labels', 'Design'],
    ['labels', 'Des'],
  ])

  await user.type(input, 'Billing')
  expect(screen.queryByText(/Nothing matches/)).toBeNull()
  await user.click(await screen.findByRole('button', { name: 'Add “Billing”' }))
  expect(input.value).toBe('')
  expect(screen.getByRole('button', { name: 'Remove Billing' })).toBeDefined()
  expect(await axe(document.body, inPage)).toHaveNoViolations()
})

test('opens from a button with the search and groups in the panel', async () => {
  const user = userEvent.setup()
  const cities = [
    { region: 'Europe', items: ['Amsterdam', 'London'] },
    { region: 'Asia', items: ['Tokyo'] },
  ]
  render(
    <Combobox multiple items={cities} defaultValue={['Tokyo']}>
      <ComboboxTrigger aria-label="City" render={<Button variant="outline" />}>
        City
      </ComboboxTrigger>
      <ComboboxContent aria-label="City">
        <ComboboxSearch aria-label="Find a city" />
        <ComboboxList>
          {(group: (typeof cities)[number]) => (
            <ComboboxGroup key={group.region} items={group.items}>
              <ComboboxLabel>{group.region}</ComboboxLabel>
              <ComboboxCollection>
                {(city: string) => (
                  <ComboboxItem key={city} value={city} note="GMT">
                    {city}
                  </ComboboxItem>
                )}
              </ComboboxCollection>
            </ComboboxGroup>
          )}
        </ComboboxList>
        <ComboboxClear render={<Button variant="ghost" size="sm" />}>Clear all</ComboboxClear>
      </ComboboxContent>
    </Combobox>,
  )
  await user.click(screen.getByRole('combobox', { name: 'City' }))
  const search = await screen.findByRole('combobox', { name: 'Find a city' })
  await waitFor(() => expect(document.activeElement).toBe(search))
  expect(screen.getByRole('group', { name: 'Europe' })).toBeDefined()
  expect(await axe(document.body, inPage)).toHaveNoViolations()

  await user.keyboard('lon')
  expect(options()).toEqual(['LondonGMT'])
  await user.click(screen.getByRole('button', { name: 'Clear all' }))
  await waitFor(() => expect(screen.queryByRole('option', { selected: true })).toBeNull())
})
