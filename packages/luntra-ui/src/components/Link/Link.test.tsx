import { render, screen } from '@testing-library/react'
import type { ComponentProps } from 'react'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { Link } from './Link'

const RouterLink = ({ to, ...props }: ComponentProps<'a'> & { to: string }) => (
  <a {...props} href={`/app${to}`} />
)

test('is a link that takes a className', async () => {
  const { container } = render(
    <Link href="/guide" className="font-semibold">
      Guide
    </Link>,
  )
  const link = screen.getByRole('link', { name: 'Guide' })
  expect(link.getAttribute('href')).toBe('/guide')
  expect(link.className).toContain('underline')
  expect(link.className).toContain('font-semibold')
  expect(await axe(container)).toHaveNoViolations()
})

test("works with a router's link", () => {
  render(<Link render={<RouterLink to="/guide" />}>Guide</Link>)
  const link = screen.getByRole('link', { name: 'Guide' })
  expect(link.getAttribute('href')).toBe('/app/guide')
  expect(link.className).toContain('underline')
})

test('says that it goes to another site', async () => {
  const { container } = render(
    <>
      <Link external href="https://example.com">
        Example
      </Link>
      <Link external externalLabel="andere site" href="https://example.com">
        Voorbeeld
      </Link>
    </>,
  )
  expect(screen.getByRole('link', { name: 'Example, another site' })).toBeTruthy()
  expect(screen.getByRole('link', { name: 'Voorbeeld, andere site' })).toBeTruthy()
  expect(await axe(container)).toHaveNoViolations()
})
