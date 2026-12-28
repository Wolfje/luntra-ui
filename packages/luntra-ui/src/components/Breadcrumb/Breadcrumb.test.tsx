import { render, screen, within } from '@testing-library/react'
import type { ComponentProps } from 'react'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from './Breadcrumb'

const RouterLink = ({ to, ...props }: ComponentProps<'a'> & { to: string }) => (
  <a {...props} href={`/app${to}`} />
)

test('is a named list of links that ends with the current page', async () => {
  const { container } = render(
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/projects">Projects</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis label="Three levels hidden" />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink render={<RouterLink to="/payment" />}>Payment</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Saved cards</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>,
  )
  const nav = screen.getByRole('navigation', { name: 'Breadcrumb' })
  // The separators are not read out.
  expect(within(nav).getAllByRole('listitem')).toHaveLength(4)
  expect(screen.getByRole('link', { name: 'Projects' }).getAttribute('href')).toBe('/projects')
  expect(screen.getByRole('link', { name: 'Payment' }).getAttribute('href')).toBe('/app/payment')
  expect(screen.getByText('Three levels hidden')).toBeTruthy()
  expect(screen.getByText('Saved cards').getAttribute('aria-current')).toBe('page')
  expect(await axe(container)).toHaveNoViolations()
})

test('takes another name and another separator', () => {
  render(
    <Breadcrumb aria-label="Kruimelpad">
      <BreadcrumbList>
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
      </BreadcrumbList>
    </Breadcrumb>,
  )
  expect(screen.getByRole('navigation', { name: 'Kruimelpad' }).textContent).toBe('/')
})
