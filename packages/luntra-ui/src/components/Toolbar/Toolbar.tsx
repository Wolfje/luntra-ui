import { Toolbar as BaseToolbar } from '@base-ui/react/toolbar'
import type { ComponentProps } from 'react'
import { withClassName } from '../../lib/cn.js'
import { Input } from '../Input/Input.js'

export type ToolbarProps = ComponentProps<typeof BaseToolbar.Root>
export type ToolbarGroupProps = ComponentProps<typeof BaseToolbar.Group>
export type ToolbarButtonProps = ComponentProps<typeof BaseToolbar.Button>
export type ToolbarItemProps = ComponentProps<typeof BaseToolbar.Button>
export type ToolbarInputProps = ComponentProps<typeof BaseToolbar.Input>
export type ToolbarSeparatorProps = ComponentProps<typeof BaseToolbar.Separator>

/** Tools in one bar. It is one stop for the Tab key, and arrow keys move inside it. */
export const Toolbar = ({ className, ...props }: ToolbarProps) => (
  <BaseToolbar.Root
    {...props}
    className={withClassName(
      'group/toolbar flex w-fit max-w-full items-center gap-1 rounded-control border border-line bg-surface p-1 data-[orientation=vertical]:flex-col max-md:data-[orientation=horizontal]:w-full max-md:data-[orientation=horizontal]:overflow-x-auto',
      className,
    )}
  />
)

/** Tools that belong together. Name it with `aria-label`. */
export const ToolbarGroup = ({ className, ...props }: ToolbarGroupProps) => (
  <BaseToolbar.Group
    {...props}
    className={withClassName(
      'flex shrink-0 items-center gap-0.5 data-[orientation=vertical]:flex-col',
      className,
    )}
  />
)

/** One tool. A disabled one can still be reached, so that screen readers find it. */
export const ToolbarButton = ({ className, ...props }: ToolbarButtonProps) => (
  <BaseToolbar.Button
    {...props}
    className={withClassName(
      "inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-tag px-2 text-ink-muted text-ui hover:bg-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 aria-pressed:bg-primary-subtle aria-pressed:text-primary-ink data-disabled:cursor-default data-disabled:opacity-45 max-md:h-11 max-md:min-w-11 max-md:font-medium max-md:text-base [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
      className,
    )}
  />
)

/** Makes a control with its own look, such as a Button, part of the bar. Pass it to `render`. */
export const ToolbarItem = (props: ToolbarItemProps) => <BaseToolbar.Button {...props} />

/** An Input in the bar. Arrow keys leave it once the cursor is at the end of the text. */
export const ToolbarInput = ({ className, ...props }: ToolbarInputProps) => (
  <BaseToolbar.Input
    {...props}
    render={<Input />}
    className={withClassName('h-8 w-40 shrink-0 max-md:h-11', className)}
  />
)

/** A line between groups, across the direction of the bar. */
export const ToolbarSeparator = ({ className, ...props }: ToolbarSeparatorProps) => (
  <BaseToolbar.Separator
    {...props}
    className={withClassName(
      'mx-1 h-5 w-px shrink-0 bg-line group-data-[orientation=vertical]/toolbar:mx-0 group-data-[orientation=vertical]/toolbar:my-1 group-data-[orientation=vertical]/toolbar:h-px group-data-[orientation=vertical]/toolbar:w-5',
      className,
    )}
  />
)
