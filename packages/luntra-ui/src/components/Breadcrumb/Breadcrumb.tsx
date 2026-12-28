'use client'

import { useRender } from '@base-ui/react/use-render'
import { ChevronLeft, ChevronRight, Ellipsis } from 'lucide-react'
import type { ComponentProps } from 'react'
import { cn } from '../../lib/cn.js'

export type BreadcrumbProps = ComponentProps<'nav'>
export type BreadcrumbListProps = ComponentProps<'ol'>
export type BreadcrumbItemProps = ComponentProps<'li'>
export type BreadcrumbLinkProps = useRender.ComponentProps<'a'>
export type BreadcrumbPageProps = ComponentProps<'span'>
export type BreadcrumbSeparatorProps = ComponentProps<'li'>
export interface BreadcrumbEllipsisProps extends ComponentProps<'span'> {
  /** What screen readers say for the dots, such as "Three levels hidden". */
  label?: string
}

/** The path to this page. On small screens it is one link, back to the page above. */
export const Breadcrumb = ({ 'aria-label': label = 'Breadcrumb', ...props }: BreadcrumbProps) => (
  <nav {...props} aria-label={label} />
)

/** Holds the parts of the path in order. */
export const BreadcrumbList = ({ className, ...props }: BreadcrumbListProps) => (
  <ol
    {...props}
    className={cn(
      'flex flex-wrap items-center gap-1.5 text-ink-muted text-ui',
      // On small screens only the last item with a link stays.
      'max-md:*:not-[:nth-last-child(1_of_:has(>a))]:hidden',
      className,
    )}
  />
)

/** One level of the path. */
export const BreadcrumbItem = ({ className, ...props }: BreadcrumbItemProps) => (
  <li {...props} className={cn('inline-flex items-center', className)} />
)

/** A page above this one. Pass your router's link to `render`. */
export const BreadcrumbLink = ({ render, className, children, ...props }: BreadcrumbLinkProps) =>
  useRender({
    defaultTagName: 'a',
    render,
    props: {
      ...props,
      className: cn(
        'inline-flex items-center gap-1 rounded-tag hover:text-ink focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 max-md:h-11 max-md:text-base max-md:text-primary-ink max-md:hover:text-primary-ink',
        className,
      ),
      children: (
        <>
          <ChevronLeft aria-hidden="true" className="size-5 shrink-0 md:hidden" />
          {children}
        </>
      ),
    },
  })

/** This page. It comes last and is not a link. */
export const BreadcrumbPage = ({ className, ...props }: BreadcrumbPageProps) => (
  <span aria-current="page" {...props} className={cn('text-ink', className)} />
)

/** Goes between two items. Pass another icon as its content to change it. */
export const BreadcrumbSeparator = ({
  className,
  children = <ChevronRight />,
  ...props
}: BreadcrumbSeparatorProps) => (
  <li {...props} role="presentation" aria-hidden="true" className={cn('[&>svg]:size-4', className)}>
    {children}
  </li>
)

/** Stands for the levels that a long path leaves out. */
export const BreadcrumbEllipsis = ({
  label = 'More levels',
  className,
  ...props
}: BreadcrumbEllipsisProps) => (
  <span {...props} className={cn('inline-flex items-center', className)}>
    <Ellipsis aria-hidden="true" className="size-4" />
    <span className="sr-only">{label}</span>
  </span>
)
