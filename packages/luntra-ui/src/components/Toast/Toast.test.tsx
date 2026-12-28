import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { Toaster, toast } from './Toast'

afterEach(() => act(() => toast.close()))

const show = (options: Parameters<typeof toast>[0]) => {
  let id = ''
  act(() => {
    id = toast(options)
  })
  return id
}
const find = (name: string) => screen.findByRole('dialog', { name })

test('shows a message from anywhere, where screen readers hear it', async () => {
  render(<Toaster />)
  show({ title: 'Project archived', description: 'You can find it in Archive.' })
  const message = await find('Project archived')
  const region = screen.getByRole('region', { name: 'Notifications' })
  expect(region.getAttribute('aria-live')).toBe('polite')
  expect(region.contains(message)).toBe(true)
  expect(within(message).getByText('You can find it in Archive.')).toBeTruthy()
  expect(await axe(document.body)).toHaveNoViolations()
})

test('takes a short text', async () => {
  render(<Toaster />)
  show('Saved')
  expect(await find('Saved')).toBeTruthy()
})

test.each(['info', 'success', 'warning', 'destructive'] as const)(
  'the %s variant has an icon',
  async (variant) => {
    render(<Toaster />)
    show({ title: 'Message', variant })
    const message = await find('Message')
    expect(message.getAttribute('data-type')).toBe(variant)
    // One more than the cross on the close button.
    expect(message.querySelectorAll('svg')).toHaveLength(2)
  },
)

test('an action runs once and closes the toast', async () => {
  const user = userEvent.setup()
  const onClick = vi.fn()
  render(<Toaster />)
  show({ title: 'Project archived', action: { label: 'Undo', onClick } })
  await user.click(await screen.findByRole('button', { name: 'Undo' }))
  expect(onClick).toHaveBeenCalledOnce()
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
})

test('the close button closes it', async () => {
  const user = userEvent.setup()
  const onClose = vi.fn()
  render(<Toaster closeLabel="Sluiten" />)
  show({ title: 'Opgeslagen', onClose })
  // Base UI only offers the button to screen readers once someone is in the toast, so that the
  // message is read out without it.
  await user.hover(await find('Opgeslagen'))
  await user.click(screen.getByRole('button', { name: 'Sluiten' }))
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  expect(onClose).toHaveBeenCalledOnce()
})

test('leaves by itself, but waits while someone points at it', async () => {
  const user = userEvent.setup()
  render(<Toaster timeout={200} />)
  show('Saved')
  await user.hover(await find('Saved'))
  await new Promise((done) => setTimeout(done, 400))
  expect(screen.getByRole('dialog')).toBeTruthy()

  await user.unhover(screen.getByRole('region'))
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
})

test('F6 moves into the toasts, which then wait, and back', async () => {
  const user = userEvent.setup()
  render(
    <>
      <button type="button">Archive</button>
      <Toaster timeout={200} />
    </>,
  )
  await user.tab()
  show('Saved')
  await find('Saved')
  await user.keyboard('{F6}')
  expect(document.activeElement).toBe(screen.getByRole('region'))
  await new Promise((done) => setTimeout(done, 400))
  expect(screen.getByRole('dialog')).toBeTruthy()
  await user.keyboard('{F6}')
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Archive' }))
})

test('an update changes only what it names', async () => {
  render(<Toaster />)
  const id = show({ title: 'Sending', variant: 'info', timeout: 0 })
  await find('Sending')
  act(() => toast.update(id, { title: 'Sent' }))
  expect((await find('Sent')).getAttribute('data-type')).toBe('info')
  act(() => toast.close(id))
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
})

test('follows a promise', async () => {
  render(<Toaster />)
  let finish = (_: string) => {}
  let result: Promise<string> | undefined
  act(() => {
    result = toast.promise(new Promise<string>((resolve) => (finish = resolve)), {
      loading: { title: 'Uploading', description: 'This can take a minute.' },
      success: (name) => `${name} is ready`,
      error: 'Could not upload the file',
    })
  })
  await find('Uploading')
  await act(async () => finish('Report.pdf'))
  const message = await find('Report.pdf is ready')
  expect(within(message).queryByText('This can take a minute.')).toBeNull()
  expect(await result).toBe('Report.pdf')
})

test('says when a promise fails', async () => {
  render(<Toaster />)
  act(() => {
    toast
      .promise(Promise.reject(new Error('offline')), {
        loading: 'Uploading',
        success: 'Uploaded',
        error: (error) => ({ title: 'Could not upload', description: (error as Error).message }),
      })
      .catch(() => {})
  })
  const message = await find('Could not upload')
  expect(within(message).getByText('offline')).toBeTruthy()
})
