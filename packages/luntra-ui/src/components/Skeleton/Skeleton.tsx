import type { ComponentProps } from 'react'
import { cn } from '../../lib/cn.js'

export type SkeletonProps = ComponentProps<'div'>

/**
 * Holds the place of something that is loading. Set its size with `className`.
 * Screen readers skip it, so say elsewhere that the content is on its way.
 */
export const Skeleton = ({ className, ...props }: SkeletonProps) => (
  <div
    aria-hidden="true"
    {...props}
    className={cn('animate-pulse rounded-tag bg-hover motion-reduce:animate-none', className)}
  />
)
