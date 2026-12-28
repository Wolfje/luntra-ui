import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { sent } from '../../../test/form'
import { Field, FieldItem, FieldLabel, FieldLegend, FieldSet } from '../Field/Field'
import { Checkbox, CheckboxGroup } from './Checkbox'

test('is ticked by a press on its label, and sends its value', async () => {
  const user = userEvent.setup()
  const { container } = render(
    <form>
      <Field name="terms">
        <FieldLabel>I agree to the terms</FieldLabel>
        <Checkbox />
      </Field>
    </form>,
  )
  const checkbox = screen.getByRole('checkbox', { name: 'I agree to the terms' })
  expect(checkbox.getAttribute('aria-checked')).toBe('false')
  expect(sent()).toEqual([])
  expect(await axe(container)).toHaveNoViolations()

  await user.click(screen.getByText('I agree to the terms'))

  expect(checkbox.getAttribute('aria-checked')).toBe('true')
  expect(sent()).toEqual([['terms', 'on']])
  expect(await axe(container)).toHaveNoViolations()
})

test('the space key ticks it, and a disabled one stays as it is', async () => {
  const user = userEvent.setup()
  render(
    <>
      <Checkbox aria-label="Drafts" />
      <Checkbox aria-label="Locked" defaultChecked disabled />
    </>,
  )
  await user.tab()
  await user.keyboard(' ')
  expect(screen.getByRole('checkbox', { name: 'Drafts' }).getAttribute('aria-checked')).toBe('true')
  const locked = screen.getByRole('checkbox', { name: 'Locked' })
  await user.click(locked)
  expect(locked.getAttribute('aria-checked')).toBe('true')
})

test('one checkbox turns the whole group on, and is mixed when some are on', async () => {
  const user = userEvent.setup()
  const { container } = render(
    <form>
      <Field name="show">
        <FieldSet
          render={<CheckboxGroup allValues={['drafts', 'archived']} defaultValue={['drafts']} />}
        >
          <FieldLegend>Show</FieldLegend>
          <FieldItem>
            <Checkbox parent />
            <FieldLabel>All projects</FieldLabel>
          </FieldItem>
          <FieldItem>
            <Checkbox value="drafts" />
            <FieldLabel>Drafts</FieldLabel>
          </FieldItem>
          <FieldItem>
            <Checkbox value="archived" />
            <FieldLabel>Archived</FieldLabel>
          </FieldItem>
        </FieldSet>
      </Field>
    </form>,
  )
  const all = screen.getByRole('checkbox', { name: 'All projects' })
  expect(screen.getByRole('group', { name: 'Show' })).toBeDefined()
  expect(all.getAttribute('aria-checked')).toBe('mixed')
  expect(sent()).toEqual([['show', 'drafts']])
  expect(await axe(container)).toHaveNoViolations()

  await user.click(all)

  expect(all.getAttribute('aria-checked')).toBe('true')
  expect(sent()).toEqual([
    ['show', 'drafts'],
    ['show', 'archived'],
  ])
})
