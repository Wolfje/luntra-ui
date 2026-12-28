import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { axe } from '../../../test/axe'
import { Button } from '../Button/Button'
import { Dialog, DialogContent, DialogTitle } from '../Dialog/Dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './AlertDialog'

const Delete = ({ onDelete }: { onDelete?: () => void }) => (
  <AlertDialog>
    <AlertDialogTrigger render={<Button>Delete</Button>} />
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Delete “Legacy exports”?</AlertDialogTitle>
        <AlertDialogDescription>You cannot undo it.</AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Keep project</AlertDialogCancel>
        <AlertDialogAction variant="destructive" onClick={onDelete}>
          Delete project
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
)
const open = async () => {
  const user = userEvent.setup()
  const trigger = screen.getByRole('button', { name: 'Delete' })
  trigger.focus()
  await user.keyboard('{Enter}')
  const dialog = await screen.findByRole('alertdialog', { name: 'Delete “Legacy exports”?' })
  return { user, trigger, dialog }
}
const closed = () => waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())

test('starts on the safe choice, and is described by its text', async () => {
  render(<Delete />)
  const { dialog } = await open()
  await waitFor(() =>
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Keep project' })),
  )
  const describedBy = dialog.getAttribute('aria-describedby') ?? ''
  expect(document.getElementById(describedBy)?.textContent).toBe('You cannot undo it.')
  expect(await axe(document.body, { rules: { region: { enabled: false } } })).toHaveNoViolations()
})

test('a click outside leaves it open, and Escape closes it', async () => {
  render(<Delete />)
  const { user, trigger, dialog } = await open()
  await user.click(dialog.parentElement as HTMLElement)
  await new Promise((resolve) => setTimeout(resolve, 50))
  expect(screen.getByRole('alertdialog')).toBeDefined()

  await user.keyboard('{Escape}')
  await closed()
  expect(document.activeElement).toBe(trigger)
})

test('only the action acts, and both buttons close it', async () => {
  const onDelete = vi.fn()
  render(<Delete onDelete={onDelete} />)
  const first = await open()
  await first.user.click(screen.getByRole('button', { name: 'Keep project' }))
  await closed()
  expect(onDelete).not.toHaveBeenCalled()

  const second = await open()
  await second.user.click(screen.getByRole('button', { name: 'Delete project' }))
  await closed()
  expect(onDelete).toHaveBeenCalledTimes(1)
})

test('looks the same as Dialog', async () => {
  const { unmount } = render(<Delete />)
  const { dialog } = await open()
  const look = dialog.className
  unmount()
  render(
    <Dialog open>
      <DialogContent>
        <DialogTitle>Rename</DialogTitle>
      </DialogContent>
    </Dialog>,
  )
  expect(screen.getByRole('dialog').className).toBe(look)
})
