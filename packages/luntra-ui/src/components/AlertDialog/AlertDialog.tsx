import { AlertDialog as BaseAlertDialog } from '@base-ui/react/alert-dialog'
import type { ComponentProps } from 'react'
import { Button, type ButtonProps } from '../Button/Button.js'
import {
  DialogContent,
  type DialogContentProps,
  DialogDescription,
  type DialogDescriptionProps,
  DialogFooter,
  type DialogFooterProps,
  DialogHeader,
  type DialogHeaderProps,
  DialogTitle,
  type DialogTitleProps,
} from '../Dialog/Dialog.js'

export type AlertDialogProps = ComponentProps<typeof BaseAlertDialog.Root>
export type AlertDialogTriggerProps = ComponentProps<typeof BaseAlertDialog.Trigger>
export type AlertDialogContentProps = DialogContentProps
export type AlertDialogHeaderProps = DialogHeaderProps
export type AlertDialogTitleProps = DialogTitleProps
export type AlertDialogDescriptionProps = DialogDescriptionProps
export type AlertDialogFooterProps = DialogFooterProps
export type AlertDialogActionProps = ButtonProps
export type AlertDialogCancelProps = ButtonProps

/** A decision people make before they go on. Only its buttons and Escape close it. */
export const AlertDialog = (props: AlertDialogProps) => <BaseAlertDialog.Root {...props} />

/** Opens the dialog. Pass a Button to `render`. */
export const AlertDialogTrigger = (props: AlertDialogTriggerProps) => (
  <BaseAlertDialog.Trigger {...props} />
)

/** The dialog itself. It looks the same as Dialog, because it is made of the same parts. */
export const AlertDialogContent = (props: AlertDialogContentProps) => <DialogContent {...props} />

/** Holds the title and description. */
export const AlertDialogHeader = (props: AlertDialogHeaderProps) => <DialogHeader {...props} />

/** Asks the question. Every alert dialog needs one. */
export const AlertDialogTitle = (props: AlertDialogTitleProps) => <DialogTitle {...props} />

/** Says what will happen. Every alert dialog needs one. */
export const AlertDialogDescription = (props: AlertDialogDescriptionProps) => (
  <DialogDescription {...props} />
)

/** Holds the buttons: the safe one first, so that focus starts there, and the action last. */
export const AlertDialogFooter = (props: AlertDialogFooterProps) => <DialogFooter {...props} />

/** Does it, and closes the dialog. Name the action, such as “Delete project”. */
export const AlertDialogAction = (props: AlertDialogActionProps) => (
  <BaseAlertDialog.Close render={<Button {...props} />} />
)

/** The safe choice, which closes the dialog. */
export const AlertDialogCancel = (props: AlertDialogCancelProps) => (
  <BaseAlertDialog.Close render={<Button variant="outline" {...props} />} />
)
