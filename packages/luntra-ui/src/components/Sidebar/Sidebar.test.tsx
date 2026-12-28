import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { House, Inbox } from 'lucide-react'
import type { ComponentProps } from 'react'
import { beforeEach, expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
} from './Sidebar'

/** Stands in for a router's link: it handles the click itself, without loading a page. */
function RouterLink({ to, onClick, ...props }: ComponentProps<'a'> & { to: string }) {
  return (
    <a
      {...props}
      href={to}
      onClick={(event) => {
        onClick?.(event)
        event.preventDefault()
      }}
    />
  )
}

function App(props: ComponentProps<typeof SidebarProvider>) {
  return (
    <SidebarProvider {...props}>
      <Sidebar>
        <SidebarHeader>Acme</SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton icon={<House />} isActive render={<RouterLink to="/" />}>
                  Home
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton icon={<Inbox />} badge={4} render={<RouterLink to="/inbox" />}>
                  Inbox
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuSub icon={<Inbox />} label="Projects">
                <SidebarMenuSubItem>
                  <SidebarMenuSubButton render={<RouterLink to="/drafts" />}>
                    Drafts
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              </SidebarMenuSub>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>Ada Moss</SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <SidebarTrigger />
      </SidebarInset>
    </SidebarProvider>
  )
}

function screenIs(size: 'small' | 'large') {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: size === 'small' && query === '(width < 48rem)',
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }))
}

beforeEach(() => screenIs('large'))

const page = () => axe(document.body, { rules: { region: { enabled: false } } })
const toggle = () => screen.getByRole('button', { name: 'Toggle sidebar' })

test('is named navigation that marks the current page', async () => {
  render(<App />)

  const nav = screen.getByRole('navigation', { name: 'Main' })
  const home = within(nav).getByRole('link', { name: 'Home' })
  expect(home.getAttribute('aria-current')).toBe('page')
  expect(home.getAttribute('href')).toBe('/')
  expect(within(nav).getByRole('link', { name: 'Inbox 4' }).hasAttribute('aria-current')).toBe(
    false,
  )
  expect(within(nav).getByRole('group', { name: 'Workspace' })).toBeTruthy()
  expect(await page()).toHaveNoViolations()
})

test('opens and closes the pages below an item', async () => {
  const user = userEvent.setup()
  render(<App />)
  const projects = screen.getByRole('button', { name: 'Projects' })
  expect(projects.getAttribute('aria-expanded')).toBe('false')
  expect(screen.queryByRole('link', { name: 'Drafts' })).toBeNull()

  projects.focus()
  await user.keyboard('{Enter}')

  expect(projects.getAttribute('aria-expanded')).toBe('true')
  expect(screen.getByRole('link', { name: 'Drafts' })).toBeTruthy()
  expect(await page()).toHaveNoViolations()
})

test('collapses to icons that keep their name, and shows it on hover', async () => {
  const user = userEvent.setup()
  const onOpenChange = vi.fn()
  render(<App onOpenChange={onOpenChange} />)
  expect(toggle().getAttribute('aria-expanded')).toBe('true')

  await user.click(toggle())

  expect(onOpenChange).toHaveBeenLastCalledWith(false)
  expect(toggle().getAttribute('aria-expanded')).toBe('false')
  const home = screen.getByRole('link', { name: 'Home' })
  expect(screen.getAllByText('Home')).toHaveLength(1)
  await user.hover(home)
  await waitFor(() => expect(screen.getAllByText('Home')).toHaveLength(2))
  expect(await page()).toHaveNoViolations()
})

test('Control or Command with B collapses it and opens it again', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.keyboard('{Control>}b{/Control}')
  expect(toggle().getAttribute('aria-expanded')).toBe('false')
  await user.keyboard('{Meta>}b{/Meta}')
  expect(toggle().getAttribute('aria-expanded')).toBe('true')
})

test('leaves Control with B to the browser when it can not collapse', async () => {
  const user = userEvent.setup()
  render(
    <SidebarProvider>
      <Sidebar collapsible="none" />
    </SidebarProvider>,
  )
  const seen = vi.fn((event: KeyboardEvent) => event.defaultPrevented)
  window.addEventListener('keydown', seen)
  await user.keyboard('{Control>}b{/Control}')
  window.removeEventListener('keydown', seen)
  expect(seen).toHaveLastReturnedWith(false)
})

test('shows the pages below an icon in a popup, and Escape returns to the icon', async () => {
  const user = userEvent.setup()
  render(<App defaultOpen={false} />)
  const projects = screen.getByRole('button', { name: 'Projects' })

  await user.click(projects)
  const popup = await screen.findByRole('dialog', { name: 'Projects' })
  expect(within(popup).getByRole('link', { name: 'Drafts' })).toBeTruthy()
  expect(await page()).toHaveNoViolations()

  await user.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  expect(document.activeElement).toBe(projects)
})

test('is a drawer on small screens that returns focus when it closes', async () => {
  screenIs('small')
  const user = userEvent.setup()
  render(<App />)
  expect(screen.queryByRole('navigation')).toBeNull()
  expect(toggle().getAttribute('aria-expanded')).toBe('false')

  toggle().focus()
  await user.keyboard('{Enter}')
  const drawer = await screen.findByRole('dialog', { name: 'Main' })
  await waitFor(() => expect(drawer.contains(document.activeElement)).toBe(true))
  expect(within(drawer).getByRole('navigation', { name: 'Main' })).toBeTruthy()
  expect(await page()).toHaveNoViolations()

  await user.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  expect(document.activeElement).toBe(toggle())
})

test('the drawer closes after picking a page', async () => {
  screenIs('small')
  const user = userEvent.setup()
  render(<App />)
  await user.click(toggle())
  await screen.findByRole('dialog')

  await user.click(screen.getByRole('button', { name: 'Projects' }))
  expect(screen.getByRole('dialog')).toBeTruthy()
  await user.click(screen.getByRole('link', { name: 'Drafts' }))

  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
})

test('has the data attributes that the docs list', async () => {
  const user = userEvent.setup()
  render(<App />)
  const nav = screen.getByRole('navigation', { name: 'Main' })
  const projects = () => screen.getByRole('button', { name: 'Projects' }).closest('li')
  expect(nav.hasAttribute('data-collapsed')).toBe(false)
  expect(projects()?.hasAttribute('data-closed')).toBe(true)
  await user.click(screen.getByRole('button', { name: 'Projects' }))
  expect(projects()?.hasAttribute('data-open')).toBe(true)

  await user.click(toggle())
  expect(nav.hasAttribute('data-collapsed')).toBe(true)
  expect(projects()?.hasAttribute('data-open')).toBe(false)
  const home = screen.getByRole('link', { name: 'Home' })
  await user.hover(home)
  await waitFor(() => expect(home.hasAttribute('data-popup-open')).toBe(true))
})
