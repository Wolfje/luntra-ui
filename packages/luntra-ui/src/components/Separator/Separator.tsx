import { Separator as BaseSeparator } from '@base-ui/react/separator'
import type { ComponentProps } from 'react'
import { withClassName } from '../../lib/cn.js'

export type SeparatorProps = ComponentProps<typeof BaseSeparator>

/** A thin line between two parts. Set `aria-hidden` when it is only there for looks. */
export const Separator = ({ className, ...props }: SeparatorProps) => (
  <BaseSeparator
    {...props}
    className={withClassName(
      'shrink-0 bg-line data-[orientation=horizontal]:h-px data-[orientation=vertical]:w-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:self-stretch',
      className,
    )}
  />
)
