'use client'

import { Toast as BaseToast } from '@base-ui/react/toast'
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { withClassName } from '../../lib/cn.js'
import { Button } from '../Button/Button.js'
import { Spinner } from '../Spinner/Spinner.js'

export type ToastVariant = 'default' | 'info' | 'success' | 'warning' | 'destructive'

export interface ToastOptions {
  /** What happened, in a few words. */
  title?: ReactNode
  /** What it means, or what to do. */
  description?: ReactNode
  /** Adds an icon in the status colour. */
  variant?: ToastVariant
  /** One button, such as Undo. Pressing it also closes the toast. */
  action?: { label: ReactNode; onClick?: () => void }
  /** Milliseconds until it leaves. `0` keeps it until someone closes it. */
  timeout?: number
  /** `high` makes screen readers stop what they are saying. Only for what can't wait. */
  priority?: 'low' | 'high'
  /** Runs when it closes, for any reason. */
  onClose?: () => void
}

export interface ToastPromiseOptions<Value> {
  /** Shown with a Spinner while you wait. */
  loading: string | ToastOptions
  success: string | ToastOptions | ((value: Value) => string | ToastOptions)
  error: string | ToastOptions | ((error: unknown) => string | ToastOptions)
}

export interface ToasterProps
  extends ComponentProps<typeof BaseToast.Viewport>,
    Pick<ComponentProps<typeof BaseToast.Provider>, 'limit' | 'timeout'> {
  /** The name of the close button for screen readers. */
  closeLabel?: string
}

const manager = BaseToast.createToastManager()

const icons: Record<string, ReactNode> = {
  info: <Info aria-hidden="true" className="size-5 shrink-0 text-primary-ink" />,
  success: <CircleCheck aria-hidden="true" className="size-5 shrink-0 text-success" />,
  warning: <TriangleAlert aria-hidden="true" className="size-5 shrink-0 text-warning" />,
  destructive: <CircleAlert aria-hidden="true" className="size-5 shrink-0 text-danger" />,
  // The types that Base UI gives a toast that waits for a promise.
  loading: <Spinner aria-hidden="true" size="sm" className="mx-0.5 text-ink-muted" />,
  error: <CircleAlert aria-hidden="true" className="size-5 shrink-0 text-danger" />,
}

/** Leaves out what isn't given, so that an update only changes what it names. */
const toBase = (options: string | ToastOptions) => {
  const { variant, action, ...rest } = typeof options === 'string' ? { title: options } : options
  return {
    ...rest,
    ...(variant && { type: variant }),
    ...(action && { actionProps: { children: action.label, onClick: action.onClick } }),
  }
}

const settled =
  <Result,>(options: string | ToastOptions | ((result: Result) => string | ToastOptions)) =>
  (
    result: Result, // Takes away what only made sense while waiting.
  ) => ({
    description: undefined,
    actionProps: undefined,
    ...toBase(typeof options === 'function' ? options(result) : options),
  })

/**
 * Shows a short message, from anywhere in the app. Needs one `Toaster` on the page.
 * Returns an id for `toast.update` and `toast.close`.
 */
export const toast = Object.assign(
  (options: string | ToastOptions): string => manager.add(toBase(options)),
  {
    /** Changes a toast that is showing. */
    update: (id: string, options: string | ToastOptions): void =>
      manager.update(id, toBase(options)),
    /** Closes one toast, or all of them without an id. */
    close: (id?: string): void => manager.close(id),
    /** One toast that follows a promise, from waiting to done or failed. Returns the promise. */
    promise: <Value,>(
      promise: Promise<Value>,
      { loading, success, error }: ToastPromiseOptions<Value>,
    ): Promise<Value> =>
      manager.promise(promise, {
        loading: toBase(loading),
        success: settled(success),
        error: settled(error),
      }),
  },
)

const ToastList = ({ closeLabel }: { closeLabel: string }) => {
  const { toasts } = BaseToast.useToastManager()
  return toasts.map((item) => (
    <BaseToast.Root
      key={item.id}
      toast={item}
      className={[
        // In a pile, each toast sits a little higher and smaller than the one in front.
        '[--gap:--spacing(3)] [--peek:--spacing(2.5)] [--scale:calc(max(0,1-var(--toast-index)*0.05))]',
        '[--height:var(--toast-frontmost-height,var(--toast-height))]',
        '[--spread:calc((var(--toast-offset-y)+var(--toast-index)*var(--gap))*-1)]',
        '[--pile:calc(var(--toast-index)*var(--peek)*-1-(1-var(--scale))*var(--height))]',
        'absolute inset-x-0 bottom-0 z-[calc(1000-var(--toast-index))] h-(--height) origin-bottom rounded-card bg-overlay text-ink shadow-overlay',
        '[transform:translate(var(--toast-swipe-movement-x),calc(var(--pile)+var(--toast-swipe-movement-y)))_scale(var(--scale))]',
        // Pointing at the pile, or moving into it, spreads it out.
        'data-expanded:h-(--toast-height) data-expanded:[transform:translate(var(--toast-swipe-movement-x),calc(var(--spread)+var(--toast-swipe-movement-y)))]',
        // Keeps the pointer inside while it crosses the gap between two toasts.
        "after:absolute after:inset-x-0 after:top-full after:h-(--gap) after:content-['']",
        'transition-[transform,opacity,height] duration-300 ease-settle motion-reduce:transition-none',
        'data-starting-style:opacity-0 data-starting-style:[transform:translateY(100%)]',
        'data-ending-style:opacity-0 data-limited:opacity-0',
        'data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+100%))]',
        'data-ending-style:data-[swipe-direction=right]:[transform:translate(calc(var(--toast-swipe-movement-x)+100%),var(--spread))]',
        'focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2',
      ].join(' ')}
    >
      <BaseToast.Content className="flex items-center gap-3 overflow-hidden p-3 pl-4 transition-opacity duration-200 data-behind:opacity-0 data-expanded:opacity-100 motion-reduce:transition-none">
        {item.type && icons[item.type]}
        <div className="min-w-0 flex-1 wrap-break-word">
          <BaseToast.Title render={<div />} className="text-ui" />
          <BaseToast.Description className="font-normal text-ink-muted text-ui" />
        </div>
        <BaseToast.Action
          onClick={() => manager.close(item.id)}
          render={<Button variant="ghost" size="sm" className="shrink-0 text-primary-ink" />}
        />
        <BaseToast.Close
          aria-label={closeLabel}
          render={<Button variant="ghost" size="icon" className="size-8 shrink-0 max-md:size-11" />}
        >
          <X aria-hidden="true" />
        </BaseToast.Close>
      </BaseToast.Content>
    </BaseToast.Root>
  ))
}

/** Where toasts show up. Put one in your app, near the root. */
export const Toaster = ({
  limit,
  timeout,
  closeLabel = 'Dismiss',
  className,
  ...props
}: ToasterProps) => (
  <BaseToast.Provider toastManager={manager} limit={limit} timeout={timeout}>
    <BaseToast.Portal>
      <BaseToast.Viewport
        {...props}
        className={withClassName(
          'fixed end-6 bottom-6 z-60 w-96 max-md:inset-x-4 max-md:bottom-[max(1rem,env(safe-area-inset-bottom))] max-md:w-auto',
          className,
        )}
      >
        <ToastList closeLabel={closeLabel} />
      </BaseToast.Viewport>
    </BaseToast.Portal>
  </BaseToast.Provider>
)
