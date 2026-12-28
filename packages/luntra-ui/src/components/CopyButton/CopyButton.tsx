'use client'

import { Check, Copy, X } from 'lucide-react'
import { type ReactNode, useEffect, useState } from 'react'
import { withClassName } from '../../lib/cn.js'
import { Button, type ButtonProps } from '../Button/Button.js'

type Label =
  | { children: Exclude<ReactNode, null | undefined | boolean>; 'aria-label'?: string }
  /** With only an icon, the button needs a name for screen readers. */
  | { children?: undefined; 'aria-label': string }

export type CopyButtonProps = Omit<
  ButtonProps,
  'value' | 'size' | 'loading' | 'children' | 'aria-label'
> &
  Label & {
    /** The text to copy, or a function that finds it when the button is pressed. */
    value: string | (() => string)
    size?: 'sm' | 'default' | 'lg'
    /** Shown and read out once the text is copied. */
    copiedLabel?: string
    /** Read out when the browser doesn't allow copying. */
    failedLabel?: string
  }

const icons = { copied: Check, failed: X }

/** Copies text, and shows a tick for two seconds. */
export const CopyButton = ({
  value,
  variant = 'ghost',
  size = 'default',
  copiedLabel = 'Copied',
  failedLabel = 'Could not copy. Select the text and copy it yourself.',
  onClick,
  className,
  children,
  ...props
}: CopyButtonProps) => {
  // A new object for every press, so that pressing again starts the two seconds again.
  const [result, setResult] = useState<{ state: 'copied' | 'failed' }>()

  useEffect(() => {
    if (!result) return
    const timer = setTimeout(() => setResult(undefined), 2000)
    return () => clearTimeout(timer)
  }, [result])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(typeof value === 'function' ? value() : value)
      setResult({ state: 'copied' })
    } catch {
      setResult({ state: 'failed' })
    }
  }

  const Icon = result ? icons[result.state] : Copy
  const isIconOnly = children === undefined
  return (
    <>
      <Button
        {...props}
        variant={variant}
        size={isIconOnly && size === 'default' ? 'icon' : size}
        onClick={(event) => {
          onClick?.(event)
          if (!event.defaultPrevented) copy()
        }}
        className={withClassName(
          isIconOnly && size !== 'default' ? 'aspect-square px-0' : '',
          className,
        )}
      >
        <Icon aria-hidden="true" />
        {!isIconOnly && (result?.state === 'copied' ? copiedLabel : children)}
      </Button>
      <span role="status" className="sr-only">
        {result && (result.state === 'copied' ? copiedLabel : failedLabel)}
      </span>
    </>
  )
}
