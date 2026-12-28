import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './Card'

test('groups one subject under a heading of the right level', async () => {
  const { container } = render(
    <main>
      <h1>Projects</h1>
      <Card aria-label="Checkout" role="group" className="max-w-md">
        <CardHeader>
          <CardTitle level={2}>Checkout redesign</CardTitle>
          <CardDescription>Shorter form.</CardDescription>
          <CardAction>Live</CardAction>
        </CardHeader>
        <CardContent>14 files</CardContent>
        <CardFooter>
          <button type="button">Open project</button>
        </CardFooter>
      </Card>
    </main>,
  )
  expect(screen.getByRole('heading', { name: 'Checkout redesign', level: 2 })).toBeTruthy()
  expect(screen.getByRole('group', { name: 'Checkout' }).className).toContain('max-w-md')
  expect(await axe(container)).toHaveNoViolations()
})

test('its title is a third-level heading by default', () => {
  render(<CardTitle>Storage</CardTitle>)
  expect(screen.getByRole('heading', { name: 'Storage', level: 3 })).toBeTruthy()
})
