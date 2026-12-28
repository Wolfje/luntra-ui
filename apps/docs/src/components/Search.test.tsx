import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { Search } from './Search'

// On its own, because the index is loaded once for each page visit, also when that fails.
test('says that it is searching, and when the index does not load', async () => {
  let fail = () => {}
  const answer = new Promise<Response>((resolve) => {
    fail = () => resolve(new Response(null, { status: 500 }))
  })
  vi.stubGlobal('fetch', () => answer)
  const user = userEvent.setup()
  render(<Search />)

  await user.click(screen.getByRole('button', { name: 'Search docs' }))
  await user.type(await screen.findByRole('searchbox'), 'button')
  expect(screen.getByRole('status').textContent).toBe('Searching…')

  fail()
  expect(await screen.findByText('Search didn’t load. Reload the page to try again.')).toBeDefined()
})
