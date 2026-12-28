import type { ComponentProps } from 'react'
import { cn } from '../../lib/cn.js'

export type EmptyProps = ComponentProps<'div'>
export type EmptyHeaderProps = ComponentProps<'div'>
export type EmptyMediaProps = ComponentProps<'div'>
export interface EmptyTitleProps extends ComponentProps<'h3'> {
  /** The heading level that fits the page around it. It doesn't change the look. */
  level?: 1 | 2 | 3 | 4 | 5 | 6
}
export type EmptyDescriptionProps = ComponentProps<'p'>
export type EmptyContentProps = ComponentProps<'div'>

/** Stands where content will be, and offers the first step. */
export const Empty = ({ className, ...props }: EmptyProps) => (
  <div
    {...props}
    className={cn(
      'grid justify-items-center gap-3 rounded-card border border-line-strong border-dashed p-8 text-center',
      className,
    )}
  />
)

/** Holds the icon, the title and the description. */
export const EmptyHeader = ({ className, ...props }: EmptyHeaderProps) => (
  <div {...props} className={cn('grid justify-items-center gap-3', className)} />
)

/** An icon or a picture. Screen readers skip an icon. */
export const EmptyMedia = ({ className, ...props }: EmptyMediaProps) => (
  <div
    {...props}
    className={cn("text-primary-ink [&_svg:not([class*='size-'])]:size-8", className)}
  />
)

/** What isn't here yet. */
export const EmptyTitle = ({ level = 3, className, ...props }: EmptyTitleProps) => {
  const Heading = `h${level}` as const
  return <Heading {...props} className={cn('text-heading', className)} />
}

/** What people can do about it, in a sentence. */
export const EmptyDescription = ({ className, ...props }: EmptyDescriptionProps) => (
  <p
    {...props}
    className={cn('max-w-xs text-pretty font-normal text-ink-muted text-ui', className)}
  />
)

/** The buttons for the first step. */
export const EmptyContent = ({ className, ...props }: EmptyContentProps) => (
  <div {...props} className={cn('flex flex-wrap items-center justify-center gap-2', className)} />
)
