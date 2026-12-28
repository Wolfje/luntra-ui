'use client'

import { useRender } from '@base-ui/react/use-render'
import { cn } from '../../lib/cn.js'

export interface LinkProps extends useRender.ComponentProps<'a'> {
  /** Tells screen readers that the link goes to another site. */
  external?: boolean
  /** What they hear after the text of an external link. */
  externalLabel?: string
}

/** A link in running text. Pass your router's link to `render`. */
export const Link = ({
  external = false,
  externalLabel = 'another site',
  render,
  className,
  children,
  ...props
}: LinkProps) =>
  useRender({
    defaultTagName: 'a',
    render,
    props: {
      ...props,
      className: cn(
        'rounded-tag text-primary-ink underline decoration-1 underline-offset-3 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2',
        className,
      ),
      children: external ? (
        <>
          {children}
          <span className="sr-only">, {externalLabel}</span>
        </>
      ) : (
        children
      ),
    },
  })
