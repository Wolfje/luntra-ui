import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ChartLine } from 'lucide-react'
import type { ComponentProps } from 'react'
import { beforeEach, expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { screenIs } from '../../../test/screen'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from './NavigationMenu'

beforeEach(() => screenIs('large'))

const RouterLink = ({ to, ...props }: ComponentProps<'a'> & { to: string }) => (
  <a {...props} href={`#/app${to}`} />
)

const Site = () => (
  <header>
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Product</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink
              render={<RouterLink to="/reports" />}
              icon={<ChartLine aria-hidden />}
              description="See what is late"
              active
            >
              Reports
            </NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#/pricing" active>
            Pricing
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  </header>
)

const checkPage = () => axe(document.body, { rules: { region: { enabled: false } } })

test('a click opens the panel, and a link closes it', async () => {
  const user = userEvent.setup()
  render(<Site />)
  expect(screen.getByRole('navigation', { name: 'Main' })).toBeTruthy()
  expect(screen.getByRole('link', { name: 'Pricing' }).getAttribute('aria-current')).toBe('page')

  const trigger = screen.getByRole('button', { name: 'Product' })
  trigger.focus()
  await user.keyboard('{Enter}')
  const link = await screen.findByRole('link', { name: 'Reports See what is late' })
  expect(trigger.getAttribute('aria-expanded')).toBe('true')
  expect(link.getAttribute('href')).toBe('#/app/reports')
  expect(link.getAttribute('aria-current')).toBe('page')
  expect(await checkPage()).toHaveNoViolations()

  await user.click(link)
  await waitFor(() => expect(trigger.getAttribute('aria-expanded')).toBe('false'))
})

test('pointing at a group opens it', async () => {
  const user = userEvent.setup()
  render(<Site />)
  await user.hover(screen.getByRole('button', { name: 'Product' }))
  expect(await screen.findByRole('link', { name: /Reports/ })).toBeTruthy()
})

test('on a small screen, the links are behind a button and groups open in place', async () => {
  screenIs('small')
  const user = userEvent.setup()
  render(<Site />)
  expect(screen.queryByRole('link')).toBeNull()
  const button = screen.getByRole('button', { name: 'Menu' })
  await user.click(button)
  expect(await screen.findByRole('navigation', { name: 'Main' })).toBeTruthy()
  expect(screen.getByRole('link', { name: 'Pricing' }).getAttribute('aria-current')).toBe('page')
  expect(screen.queryByRole('link', { name: /Reports/ })).toBeNull()

  await user.click(screen.getByRole('button', { name: 'Product' }))
  const link = await screen.findByRole('link', { name: 'Reports See what is late' })
  expect(link.getAttribute('aria-current')).toBe('page')
  expect(await checkPage()).toHaveNoViolations()

  await user.click(link)
  await waitFor(() => expect(screen.queryByRole('navigation')).toBeNull())
  expect(button.getAttribute('aria-expanded')).toBe('false')
})
