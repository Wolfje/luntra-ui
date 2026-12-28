import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { Avatar } from '../Avatar/Avatar'
import { Button } from '../Button/Button'
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from './Item'

const Ada = () => (
  <>
    <ItemMedia>
      <Avatar name="Ada Moss" aria-hidden />
    </ItemMedia>
    <ItemContent>
      <ItemTitle>Ada Moss</ItemTitle>
      <ItemDescription>ada@example.com</ItemDescription>
    </ItemContent>
  </>
)

test('shows one thing in a row, with an action', async () => {
  const { container } = render(
    <Item variant="outline">
      <Ada />
      <ItemActions>
        <Button size="sm">Invite</Button>
      </ItemActions>
    </Item>,
  )
  expect(screen.getByText('Ada Moss')).toBeTruthy()
  expect(screen.getByRole('button', { name: 'Invite' })).toBeTruthy()
  expect(await axe(container)).toHaveNoViolations()
})

test('the whole row can be a link or a button', async () => {
  const user = userEvent.setup()
  const onClick = vi.fn()
  const { container } = render(
    <>
      <Item render={<a href="/people/ada" />}>
        <Ada />
      </Item>
      <Item render={<button type="button" onClick={onClick} />}>
        <Ada />
      </Item>
    </>,
  )
  expect(screen.getByRole('link', { name: /Ada Moss/ }).getAttribute('href')).toBe('/people/ada')
  await user.tab()
  await user.tab()
  await user.keyboard('{Enter}')
  expect(onClick).toHaveBeenCalledOnce()
  expect(await axe(container)).toHaveNoViolations()
})

test('a group can be a list', async () => {
  const { container } = render(
    <ItemGroup render={<ul />} aria-label="Members">
      <Item size="sm" render={<li />}>
        <Ada />
      </Item>
      <Item size="sm" render={<li />}>
        <Ada />
      </Item>
    </ItemGroup>,
  )
  expect(screen.getByRole('list', { name: 'Members' })).toBeTruthy()
  expect(screen.getAllByRole('listitem')).toHaveLength(2)
  expect(await axe(container)).toHaveNoViolations()
})

test('a separator goes between two rows', () => {
  render(
    <>
      <Item>
        <Ada />
      </Item>
      <ItemSeparator />
      <Item>
        <Ada />
      </Item>
    </>,
  )
  expect(screen.getByRole('separator')).toBeTruthy()
})
