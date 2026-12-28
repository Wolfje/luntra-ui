import { ScrollArea as BaseScrollArea } from '@base-ui/react/scroll-area'
import type { ComponentProps } from 'react'
import { cn, withClassName } from '../../lib/cn.js'

export interface ScrollAreaProps extends ComponentProps<typeof BaseScrollArea.Root> {
  /** The ways it scrolls. */
  orientation?: 'vertical' | 'horizontal' | 'both'
  /** Fades the content at an edge where more follows. */
  fade?: boolean
}

const Scrollbar = ({ orientation }: { orientation: 'vertical' | 'horizontal' }) => (
  <BaseScrollArea.Scrollbar
    orientation={orientation}
    className="flex touch-none select-none p-0.5 transition-opacity duration-150 data-[orientation=horizontal]:h-2.5 data-[orientation=vertical]:w-2.5 max-md:not-data-scrolling:opacity-0 motion-reduce:transition-none"
  >
    <BaseScrollArea.Thumb className="rounded-full bg-line-strong hover:bg-ink-muted data-[orientation=vertical]:w-full data-[orientation=horizontal]:h-full" />
  </BaseScrollArea.Scrollbar>
)

// Base UI sets the variables to how far it can still scroll, so the fade grows as people scroll.
const fades = {
  vertical:
    '[mask-image:linear-gradient(to_bottom,transparent,black_min(28px,var(--scroll-area-overflow-y-start,0px)),black_calc(100%-min(28px,var(--scroll-area-overflow-y-end,0px))),transparent)]',
  horizontal:
    '[mask-image:linear-gradient(to_right,transparent,black_min(28px,var(--scroll-area-overflow-x-start,0px)),black_calc(100%-min(28px,var(--scroll-area-overflow-x-end,0px))),transparent)]',
  both: '[mask-composite:intersect] [mask-image:linear-gradient(to_bottom,transparent,black_min(28px,var(--scroll-area-overflow-y-start,0px)),black_calc(100%-min(28px,var(--scroll-area-overflow-y-end,0px))),transparent),linear-gradient(to_right,transparent,black_min(28px,var(--scroll-area-overflow-x-start,0px)),black_calc(100%-min(28px,var(--scroll-area-overflow-x-end,0px))),transparent)]',
}

/** A box that scrolls, with the same thin bars in every browser. Give it a height or a width. */
export const ScrollArea = ({
  orientation = 'vertical',
  fade = false,
  'aria-label': label,
  className,
  children,
  ...props
}: ScrollAreaProps) => (
  <BaseScrollArea.Root
    {...props}
    className={withClassName(
      // The outline is not on what has focus, because the fade would hide part of it.
      'relative flex flex-col overflow-hidden has-[>:focus-visible]:outline-2 has-[>:focus-visible]:outline-focus has-[>:focus-visible]:outline-offset-2',
      className,
    )}
  >
    <BaseScrollArea.Viewport
      role={label ? 'region' : undefined}
      aria-label={label}
      className={cn(
        'min-h-0 w-full flex-1 rounded-[inherit] outline-none',
        orientation === 'vertical' && 'overflow-x-hidden! overscroll-y-contain',
        orientation === 'horizontal' && 'overflow-y-hidden! overscroll-x-contain',
        orientation === 'both' && 'overscroll-contain',
        fade && fades[orientation],
      )}
    >
      <BaseScrollArea.Content className={cn(orientation === 'vertical' && 'min-w-0!')}>
        {children}
      </BaseScrollArea.Content>
    </BaseScrollArea.Viewport>
    {orientation !== 'horizontal' && <Scrollbar orientation="vertical" />}
    {orientation !== 'vertical' && <Scrollbar orientation="horizontal" />}
    {orientation === 'both' && <BaseScrollArea.Corner />}
  </BaseScrollArea.Root>
)
