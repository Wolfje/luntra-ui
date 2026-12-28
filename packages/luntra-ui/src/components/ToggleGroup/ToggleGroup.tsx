'use client'

import { ToggleGroup as BaseToggleGroup } from '@base-ui/react/toggle-group'
import { cva } from 'class-variance-authority'
import { type ComponentProps, createContext, use } from 'react'
import { withClassName } from '../../lib/cn.js'
import { Toggle, type ToggleProps } from '../Toggle/Toggle.js'

const LookContext = createContext<Pick<ToggleProps, 'variant' | 'size'>>({})

const groupVariants = cva('inline-flex max-w-full', {
  variants: {
    orientation: { horizontal: '', vertical: 'flex-col' },
    joined: {
      true: '*:relative *:rounded-none *:data-pressed:z-20 *:hover:z-10 *:focus-visible:z-30',
      false: 'flex-wrap gap-0.5',
    },
  },
  compoundVariants: [
    {
      orientation: 'horizontal',
      joined: true,
      className: '*:not-first:-ml-px *:last:rounded-r-control *:first:rounded-l-control',
    },
    {
      orientation: 'vertical',
      joined: true,
      className: '*:not-first:-mt-px *:last:rounded-b-control *:first:rounded-t-control',
    },
  ],
})

export interface ToggleGroupProps
  extends ComponentProps<typeof BaseToggleGroup>,
    Pick<ToggleProps, 'variant' | 'size'> {
  /** Whether the toggles touch. By default they do when they have an outline. */
  joined?: boolean
}
export type ToggleGroupItemProps = Omit<ToggleProps, 'variant' | 'size'> & { value: string }

/** Toggles that belong together. It allows one, or any number with `multiple`. */
export const ToggleGroup = ({
  variant,
  size,
  joined = variant === 'outline',
  orientation = 'horizontal',
  className,
  children,
  ...props
}: ToggleGroupProps) => (
  <BaseToggleGroup
    {...props}
    orientation={orientation}
    className={withClassName(groupVariants({ orientation, joined }), className)}
  >
    <LookContext value={{ variant, size }}>{children}</LookContext>
  </BaseToggleGroup>
)

/** One toggle. It takes its look from the group. */
export const ToggleGroupItem = (props: ToggleGroupItemProps) => {
  const look = use(LookContext)
  return <Toggle {...props} {...look} />
}
