import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { Button } from '../Button/Button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './Dialog'

function DeleteDialog({ onDelete }: { onDelete?: () => void }) {
  return (
    <>
      <Button>Before</Button>
      <Dialog>
        <DialogTrigger render={<Button variant="destructive">Delete</Button>} />
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete “Legacy exports”?</DialogTitle>
            <DialogDescription>This removes 14 files for everyone.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="secondary">Keep project</Button>} />
            <DialogClose
              render={
                <Button variant="destructive" onClick={onDelete}>
                  Delete project
                </Button>
              }
            />
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

test('opens from its trigger, named and described by its text', async () => {
  const user = userEvent.setup()
  render(<DeleteDialog />)
  expect(screen.queryByRole('dialog')).toBeNull()

  await user.click(screen.getByRole('button', { name: 'Delete' }))

  const dialog = await screen.findByRole('dialog', { name: 'Delete “Legacy exports”?' })
  const describedBy = dialog.getAttribute('aria-describedby') ?? ''
  expect(document.getElementById(describedBy)?.textContent).toBe(
    'This removes 14 files for everyone.',
  )
  expect(await axe(document.body, { rules: { region: { enabled: false } } })).toHaveNoViolations()
})

test('keeps focus inside, and Escape closes it and returns to the trigger', async () => {
  const user = userEvent.setup()
  render(<DeleteDialog />)
  const trigger = screen.getByRole('button', { name: 'Delete' })
  trigger.focus()

  await user.keyboard('{Enter}')
  const dialog = await screen.findByRole('dialog')
  await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true))
  const stops = new Set<string | null | undefined>()
  for (let i = 0; i < 4; i++) {
    await user.tab()
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true))
    stops.add(document.activeElement?.textContent)
  }
  expect(stops).toEqual(new Set(['Keep project', 'Delete project']))

  await user.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  expect(document.activeElement).toBe(trigger)
})

test('a button in the footer acts and closes the dialog', async () => {
  const user = userEvent.setup()
  const onDelete = vi.fn()
  render(<DeleteDialog onDelete={onDelete} />)

  await user.click(screen.getByRole('button', { name: 'Delete' }))
  await user.click(await screen.findByRole('button', { name: 'Delete project' }))

  expect(onDelete).toHaveBeenCalledTimes(1)
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
})
