import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { description, sent } from '../../../test/form'
import {
  Field,
  FieldChoice,
  FieldContent,
  FieldDescription,
  FieldItem,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '../Field/Field'
import { RadioGroup, RadioGroupItem } from './RadioGroup'

test('arrow keys move the choice, and the form gets its value', async () => {
  const user = userEvent.setup()
  const { container } = render(
    <form>
      <Field name="access">
        <FieldSet render={<RadioGroup defaultValue="private" />}>
          <FieldLegend>Who can see it</FieldLegend>
          <FieldItem>
            <RadioGroupItem value="private" />
            <FieldLabel>Private</FieldLabel>
          </FieldItem>
          <FieldItem>
            <RadioGroupItem value="team" />
            <FieldLabel>Team</FieldLabel>
          </FieldItem>
        </FieldSet>
      </Field>
    </form>,
  )
  expect(screen.getByRole('radiogroup', { name: 'Who can see it' })).toBeDefined()
  expect(sent()).toEqual([['access', 'private']])
  expect(await axe(container)).toHaveNoViolations()

  await user.tab()
  expect(document.activeElement).toBe(screen.getByRole('radio', { name: 'Private' }))
  await user.keyboard('{ArrowDown}')

  const team = screen.getByRole('radio', { name: 'Team' })
  expect(document.activeElement).toBe(team)
  expect(team.getAttribute('aria-checked')).toBe('true')
  expect(sent()).toEqual([['access', 'team']])
})

test('FieldChoice names and describes an option', async () => {
  const user = userEvent.setup()
  const { container } = render(
    <Field>
      <RadioGroup defaultValue="team" aria-label="Who can see it">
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
      </RadioGroup>
    </Field>,
  )
  const option = screen.getByRole('radio', { name: 'Private' })
  expect(description(option)).toBe('Only people you invite.')
  await user.click(screen.getByText('Private'))
  expect(option.getAttribute('aria-checked')).toBe('true')
  expect(await axe(container)).toHaveNoViolations()
})
