import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import type { ComponentProps } from 'react'
import { cn, withClassName } from '../../lib/cn.js'

export type DialogProps = ComponentProps<typeof BaseDialog.Root>
export type DialogTriggerProps = ComponentProps<typeof BaseDialog.Trigger>
export type DialogContentProps = ComponentProps<typeof BaseDialog.Popup>
export type DialogHeaderProps = ComponentProps<'div'>
export type DialogTitleProps = ComponentProps<typeof BaseDialog.Title>
export type DialogDescriptionProps = ComponentProps<typeof BaseDialog.Description>
export type DialogFooterProps = ComponentProps<'div'>
export type DialogCloseProps = ComponentProps<typeof BaseDialog.Close>

/** Asks for a decision above the page. Holds the trigger and the content. */
export function Dialog(props: DialogProps) {
  return <BaseDialog.Root {...props} />
}

/** Opens the dialog. Pass a Button to `render`. */
export function DialogTrigger(props: DialogTriggerProps) {
  return <BaseDialog.Trigger {...props} />
}

/** The dialog itself, over a see-through layer. On small screens it is a sheet at the bottom. */
export function DialogContent({ className, children, ...props }: DialogContentProps) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-scrim backdrop-blur-scrim transition-opacity duration-200 ease-settle data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
      <BaseDialog.Viewport className="fixed inset-0 z-50 grid place-items-center p-5 max-md:place-items-end max-md:p-0">
        <BaseDialog.Popup
          {...props}
          className={withClassName(
            'max-h-full w-full max-w-sm overflow-y-auto rounded-dialog bg-overlay p-6 text-ink shadow-overlay transition duration-200 ease-settle focus-visible:outline-none data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none max-md:max-h-[90dvh] max-md:max-w-none max-md:rounded-b-none max-md:data-ending-style:translate-y-full max-md:data-starting-style:translate-y-full md:data-ending-style:scale-97 md:data-starting-style:scale-97',
            className,
          )}
        >
          {children}
        </BaseDialog.Popup>
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  )
}

/** Holds the title and description. */
export function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return <div {...props} className={cn('grid gap-2', className)} />
}

/** Names the decision. Every dialog needs one. */
export function DialogTitle({ className, ...props }: DialogTitleProps) {
  return <BaseDialog.Title {...props} className={withClassName('text-heading', className)} />
}

/** Says what will happen. */
export function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return (
    <BaseDialog.Description
      {...props}
      className={withClassName('font-normal text-ink-muted text-ui', className)}
    />
  )
}

/** Holds the buttons, with the main one last. On small screens they stack, the main one on top. */
export function DialogFooter({ className, ...props }: DialogFooterProps) {
  return (
    <div
      {...props}
      className={cn('mt-6 flex justify-end gap-3 max-md:flex-col-reverse md:flex-wrap', className)}
    />
  )
}

/** Closes the dialog. Pass a Button to `render`. */
export function DialogClose(props: DialogCloseProps) {
  return <BaseDialog.Close {...props} />
}
