import type { ComponentProps } from 'react'
import { cn } from '../../lib/cn.js'

export type CardProps = ComponentProps<'div'>
export type CardHeaderProps = ComponentProps<'div'>
export interface CardTitleProps extends ComponentProps<'h3'> {
  /** The heading level that fits the page around the card. It doesn't change the look. */
  level?: 1 | 2 | 3 | 4 | 5 | 6
}
export type CardDescriptionProps = ComponentProps<'p'>
export type CardActionProps = ComponentProps<'div'>
export type CardContentProps = ComponentProps<'div'>
export type CardFooterProps = ComponentProps<'div'>

/** Groups one subject. */
export const Card = ({ className, ...props }: CardProps) => (
  <div
    {...props}
    className={cn(
      'grid grid-cols-1 gap-5 rounded-card border border-line bg-surface p-5 text-ink shadow-raised',
      className,
    )}
  />
)

/** Holds the title and description, with a CardAction beside them. */
export const CardHeader = ({ className, ...props }: CardHeaderProps) => (
  <div
    {...props}
    className={cn(
      'grid grid-cols-1 items-start gap-x-3 gap-y-2 has-data-card-action:grid-cols-[minmax(0,1fr)_auto]',
      className,
    )}
  />
)

/** Names the card. */
export const CardTitle = ({ level = 3, className, ...props }: CardTitleProps) => {
  const Heading = `h${level}` as const
  return <Heading {...props} className={cn('text-heading', className)} />
}

/** Says more about the subject. */
export const CardDescription = ({ className, ...props }: CardDescriptionProps) => (
  <p {...props} className={cn('col-start-1 font-normal text-ink-muted text-ui', className)} />
)

/** A Badge or a small button in the corner of the header. */
export const CardAction = ({ className, ...props }: CardActionProps) => (
  <div
    {...props}
    data-card-action=""
    className={cn('col-start-2 row-span-2 row-start-1', className)}
  />
)

/** The content. */
export const CardContent = ({ className, ...props }: CardContentProps) => (
  <div {...props} className={cn('min-w-0 font-normal text-ui', className)} />
)

/** Holds details on the left and buttons on the right. */
export const CardFooter = ({ className, ...props }: CardFooterProps) => (
  <div {...props} className={cn('flex items-center justify-between gap-3', className)} />
)
