'use client'

import { useRender } from '@base-ui/react/use-render'
import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '../../lib/cn.js'
import { Separator, type SeparatorProps } from '../Separator/Separator.js'

const itemVariants = cva(
  [
    'flex w-full items-center rounded-control text-start',
    // A row that is a link or a button answers to the pointer and the keyboard.
    '[&:is(a,button)]:cursor-pointer [&:is(a,button)]:transition-colors [&:is(a,button)]:hover:bg-hover',
    'focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-45',
    'in-data-item-group:rounded-none in-data-item-group:px-3 in-data-item-group:focus-visible:-outline-offset-2',
  ],
  {
    variants: {
      variant: {
        default: '',
        outline: 'border border-line bg-surface',
        muted: 'bg-sunken',
      },
      size: {
        default: 'gap-3 p-3 max-md:min-h-16',
        sm: 'gap-2.5 px-2 py-1.5 in-data-item-group:py-2.5 max-md:min-h-14',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

export interface ItemProps
  extends useRender.ComponentProps<'div'>,
    VariantProps<typeof itemVariants> {}
export type ItemGroupProps = useRender.ComponentProps<'div'>
export type ItemSeparatorProps = SeparatorProps
export interface ItemMediaProps extends ComponentProps<'span'> {
  /** `icon` puts a small frame around an icon. */
  variant?: 'default' | 'icon'
}
export type ItemContentProps = ComponentProps<'span'>
export type ItemTitleProps = ComponentProps<'span'>
export type ItemDescriptionProps = ComponentProps<'span'>
export type ItemActionsProps = ComponentProps<'span'>

/** One person, file or setting in a row. Pass a link or a `<button>` to `render` to make the whole row one. */
export const Item = ({ variant, size, render, className, ...props }: ItemProps) =>
  useRender({
    defaultTagName: 'div',
    render,
    props: { ...props, className: cn(itemVariants({ variant, size }), className) },
  })

/** Rows that belong together, with lines between them. */
export const ItemGroup = ({ render, className, ...props }: ItemGroupProps) =>
  useRender({
    defaultTagName: 'div',
    render,
    props: {
      ...props,
      'data-item-group': '',
      className: cn(
        'overflow-hidden rounded-card border border-line bg-surface',
        // Not beside an ItemSeparator, which is a line of its own.
        '[&>*+*:not([role=separator],[role=separator]+*)]:border-line [&>*+*:not([role=separator],[role=separator]+*)]:border-t',
        className,
      ),
    },
  })

/** A line between two rows outside a group. A group has its own. */
export const ItemSeparator = (props: ItemSeparatorProps) => <Separator {...props} />

/** An Avatar, an icon or a picture at the start. */
export const ItemMedia = ({ variant = 'default', className, ...props }: ItemMediaProps) => (
  <span
    {...props}
    className={cn(
      'grid shrink-0 place-items-center',
      variant === 'icon' &&
        "size-10 rounded-control border border-line bg-surface text-ink [&_svg:not([class*='size-'])]:size-5",
      className,
    )}
  />
)

/** Holds the title and the description. */
export const ItemContent = ({ className, ...props }: ItemContentProps) => (
  <span {...props} className={cn('min-w-0 flex-1', className)} />
)

/** The name. A long one is cut off, so that the actions stay in view. */
export const ItemTitle = ({ className, ...props }: ItemTitleProps) => (
  <span
    {...props}
    className={cn('block truncate font-semibold text-ink text-ui max-md:text-base', className)}
  />
)

/** One line about it. */
export const ItemDescription = ({ className, ...props }: ItemDescriptionProps) => (
  <span
    {...props}
    className={cn(
      'block truncate text-caption text-ink-muted max-md:font-normal max-md:text-ui',
      className,
    )}
  />
)

/** Buttons, a Badge or an arrow at the end. */
export const ItemActions = ({ className, ...props }: ItemActionsProps) => (
  <span
    {...props}
    className={cn(
      "flex shrink-0 items-center gap-2 text-ink-muted [&_svg:not([class*='size-'])]:size-4",
      className,
    )}
  />
)
