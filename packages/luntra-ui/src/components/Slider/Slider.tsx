import { Slider as BaseSlider } from '@base-ui/react/slider'
import type { ComponentProps } from 'react'
import { withClassName } from '../../lib/cn.js'
import { labelClasses } from '../Label/Label.js'

export interface SliderProps<Value extends number | readonly number[] = number>
  extends BaseSlider.Root.Props<Value> {
  /** The name of each handle, for screen readers. Needed with two handles. */
  thumbLabels?: readonly string[]
}
export type SliderLabelProps = ComponentProps<typeof BaseSlider.Label>
export type SliderValueProps = ComponentProps<typeof BaseSlider.Value>

/**
 * Picks a rough value in a range. It has one handle, or one for each number in `value` or
 * `defaultValue`. A SliderLabel and SliderValue inside it go above the line.
 */
export const Slider = <Value extends number | readonly number[] = number>({
  thumbLabels,
  className,
  children,
  ...props
}: SliderProps<Value>) => {
  const value = props.value ?? props.defaultValue
  const thumbs = Array.isArray(value) ? value.length : 1

  return (
    <BaseSlider.Root
      aria-disabled={props.disabled || undefined}
      {...props}
      thumbAlignment={props.thumbAlignment ?? 'edge'}
      className={withClassName('grid gap-1 data-disabled:opacity-45', className)}
    >
      {children && <div className="flex items-baseline justify-between gap-3">{children}</div>}
      <BaseSlider.Control className="flex h-6 cursor-pointer touch-none select-none items-center data-disabled:cursor-default max-md:h-11">
        <BaseSlider.Track className="h-0.5 w-full rounded-full bg-line-strong">
          <BaseSlider.Indicator className="-top-px h-1 rounded-full bg-primary-edge" />
          {Array.from({ length: thumbs }, (_, index) => (
            <BaseSlider.Thumb
              // biome-ignore lint/suspicious/noArrayIndexKey: a handle is its place in the value
              key={index}
              index={index}
              aria-label={thumbLabels?.[index]}
              className="size-5 rounded-full border-2 border-primary-edge bg-on-primary shadow-raised has-focus-visible:outline-2 has-focus-visible:outline-focus has-focus-visible:outline-offset-2 max-md:size-7"
            />
          ))}
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  )
}

/** The name of the slider. */
export const SliderLabel = ({ className, ...props }: SliderLabelProps) => (
  <BaseSlider.Label {...props} className={withClassName(labelClasses, className)} />
)

/** The number, or both numbers with a dash between them. */
export const SliderValue = ({ className, ...props }: SliderValueProps) => (
  <BaseSlider.Value
    {...props}
    className={withClassName('ml-auto text-ink text-ui tabular-nums max-md:text-base', className)}
  />
)
