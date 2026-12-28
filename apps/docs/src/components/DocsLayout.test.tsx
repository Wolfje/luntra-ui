import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createSearchAPI } from 'fumadocs-core/search/server'
import type { ReactNode } from 'react'
import { beforeEach, expect, test, vi } from 'vitest'
import { axe } from '../../test/axe'
import { DocsLayout } from './DocsLayout'
import { PageLinks } from './PageLinks'

const navigation = [
  {
    title: 'Get started',
    pages: [
      {
        title: 'Installation',
        url: '/docs/installation',
        pages: [{ title: 'Registry', url: '/docs/installation/registry' }],
      },
    ],
  },
  {
    title: 'Components',
    pages: [
      { title: 'Button', url: '/docs/components/button' },
      { title: 'Dialog', url: '/docs/components/dialog' },
    ],
  },
]

/** The same index as the site's, with one page in it. */
const index = createSearchAPI('advanced', {
  indexes: [
    {
      id: 'button',
      title: 'Button',
      url: '/docs/components/button',
      structuredData: {
        headings: [{ id: 'loading', content: 'Loading' }],
        contents: [{ heading: 'loading', content: 'A spinner shows while it saves.' }],
      },
    },
  ],
})

const renderAt = async (url: string, children: ReactNode) => {
  const router = createRouter({
    routeTree: createRootRoute({ component: () => children }),
    history: createMemoryHistory({ initialEntries: [url] }),
    defaultNotFoundComponent: () => children,
  })
  render(<RouterProvider router={router as never} />)
  await screen.findByRole('main')
  return router
}

const layout = (
  <DocsLayout navigation={navigation}>
    <main id="content">
      <h1>Button</h1>
      <PageLinks navigation={navigation} url="/docs/components/button" />
    </main>
  </DocsLayout>
)

beforeEach(() => {
  localStorage.clear()
  document.documentElement.classList.remove('dark')
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
  }))
  vi.stubGlobal('scrollTo', () => {})
  vi.stubGlobal('fetch', () => index.staticGET())
})

test('shows every page, marks this one and has the landmarks and skip link', async () => {
  await renderAt('/docs/components/button', layout)

  const nav = screen.getByRole('navigation', { name: 'Docs' })
  expect(
    within(nav)
      .getAllByRole('link')
      .map((link) => link.textContent),
  ).toEqual(['Luntra UI', 'Installation', 'Registry', 'Button', 'Dialog'])
  expect(within(nav).getByRole('link', { current: 'page' }).textContent).toBe('Button')
  expect(screen.getByRole('banner')).toBeDefined()
  const skip = screen.getByRole('link', { name: 'Skip to content' })
  expect(document.querySelector(skip.getAttribute('href') ?? '')).toBe(screen.getByRole('main'))
  expect(await axe(document.body)).toHaveNoViolations()
})

test('marks a page and, more lightly, the page above it', async () => {
  await renderAt('/docs/installation/registry', layout)

  const above = screen.getByRole('link', { name: 'Installation' })
  expect(above.getAttribute('aria-current')).toBe('true')
  const list = within(above.closest('li') as HTMLElement).getByRole('list')
  expect(within(list).getByRole('link', { current: 'page' }).textContent).toBe('Registry')
})

test('links to the pages before and after this one', async () => {
  await renderAt('/docs/components/button', layout)

  const links = within(screen.getByRole('navigation', { name: 'More pages' })).getAllByRole('link')
  expect(links.map((link) => [link.textContent, link.getAttribute('href')])).toEqual([
    ['Previous page: Registry', '/docs/installation/registry'],
    ['Next page: Dialog', '/docs/components/dialog'],
  ])
})

test('switches to dark and remembers it', async () => {
  const user = userEvent.setup()
  await renderAt('/docs/components/button', layout)
  const dark = screen.getByRole('button', { name: 'Dark mode', pressed: false })

  await user.click(dark)

  await waitFor(() => expect(dark.getAttribute('aria-pressed')).toBe('true'))
  expect(document.documentElement.classList.contains('dark')).toBe(true)
  expect(localStorage.getItem('theme')).toBe('dark')
})

test('finds a page by keyboard and opens it', async () => {
  const user = userEvent.setup()
  const router = await renderAt('/docs/components/dialog', layout)

  await user.keyboard('{Control>}k{/Control}')
  const dialog = await screen.findByRole('dialog', { name: 'Search docs' })
  const field = within(dialog).getByRole('searchbox', { name: 'Search for' })
  await waitFor(() => expect(document.activeElement).toBe(field))
  await user.keyboard('spinner')

  await waitFor(() => expect(within(dialog).getByRole('status').textContent).toBe('2 results'))
  expect(
    within(dialog)
      .getAllByRole('link')
      .map((link) => link.textContent),
  ).toEqual(['Button', 'A spinner shows while it saves.'])
  expect(await axe(document.body)).toHaveNoViolations()

  await user.keyboard('{ArrowDown}{ArrowDown}{Enter}')
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  expect(router.state.location.href).toBe('/docs/components/button#loading')
})

test('says when a search finds nothing', async () => {
  const user = userEvent.setup()
  await renderAt('/docs/components/button', layout)

  await user.click(screen.getByRole('button', { name: 'Search docs' }))
  await user.type(await screen.findByRole('searchbox'), 'zzzz')

  expect(await screen.findByText(/^No results for “zzzz”/)).toBe(screen.getByRole('status'))
})
