import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { Input } from './Input'

test('takes text and is named by its label', async () => {
  const user = userEvent.setup()
  const { container } = render(<Input aria-label="Search projects" type="search" />)

  await user.type(screen.getByRole('searchbox', { name: 'Search projects' }), 'Aurora')

  expect(screen.getByDisplayValue('Aurora')).toBeDefined()
  expect(await axe(container)).toHaveNoViolations()
})

test('an input without a name fails the axe check', async () => {
  const { container } = render(<Input />)
  const { violations } = await axe(container)
  expect(violations.map((violation) => violation.id)).toEqual(['label'])
})

test('cannot be changed while disabled', async () => {
  const user = userEvent.setup()
  const { container } = render(<Input aria-label="Name" defaultValue="Ada" disabled />)

  await user.type(screen.getByRole('textbox', { name: 'Name' }), ' Moss')

  expect(screen.getByDisplayValue('Ada')).toBeDefined()
  expect(await axe(container)).toHaveNoViolations()
})
