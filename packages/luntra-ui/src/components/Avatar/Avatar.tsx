import { Avatar as BaseAvatar } from '@base-ui/react/avatar'
import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn, withClassName } from '../../lib/cn.js'

const avatarVariants = cva(
  'relative inline-grid shrink-0 select-none place-items-center overflow-hidden rounded-full border border-primary-ink/30 bg-primary-subtle text-primary-ink in-data-avatar-group:ring-2 in-data-avatar-group:ring-canvas',
  {
    variants: {
      size: {
        sm: 'size-8 text-caption',
        default: 'size-10 font-semibold text-ui',
        lg: 'size-14 text-heading',
      },
    },
    defaultVariants: { size: 'default' },
  },
)

export interface AvatarProps
  extends ComponentProps<typeof BaseAvatar.Root>,
    VariantProps<typeof avatarVariants> {
  /** The person or team. It gives the initials, and screen readers say it. */
  name?: string
  /** The address of the photo. The initials show until it has loaded, and when it fails. */
  src?: string
}
export type AvatarImageProps = ComponentProps<typeof BaseAvatar.Image>
export type AvatarFallbackProps = ComponentProps<typeof BaseAvatar.Fallback>
export type AvatarGroupProps = ComponentProps<'div'>
export interface AvatarGroupCountProps
  extends Omit<ComponentProps<'span'>, 'children'>,
    VariantProps<typeof avatarVariants> {
  /** How many more there are. */
  count: number
  /** What screen readers hear in place of `+4`. */
  label?: string
}

/** The first letters of the first and the last word. */
const initials = (name: string) => {
  const words = name.trim().split(/\s+/)
  return [words[0], words.length > 1 ? words.at(-1) : undefined]
    .map((word) => Array.from(word ?? '')[0]?.toUpperCase())
    .join('')
}

/**
 * A person or team, with initials when there is no photo.
 * Set `aria-hidden` when the name is already next to it.
 */
export const Avatar = ({ name, src, size, className, children, ...props }: AvatarProps) => (
  <BaseAvatar.Root
    role={name ? 'img' : undefined}
    aria-label={name}
    {...props}
    className={withClassName(avatarVariants({ size }), className)}
  >
    {children ?? (
      <>
        {src && <AvatarImage src={src} alt="" />}
        {name && <AvatarFallback>{initials(name)}</AvatarFallback>}
      </>
    )}
  </BaseAvatar.Root>
)

/** The photo, for when you need more than `src`. It shows once it has loaded. */
export const AvatarImage = ({ className, ...props }: AvatarImageProps) => (
  <BaseAvatar.Image
    {...props}
    className={withClassName('absolute inset-0 size-full object-cover', className)}
  />
)

/** What shows without a photo, such as an icon. */
export const AvatarFallback = (props: AvatarFallbackProps) => <BaseAvatar.Fallback {...props} />

/** Several people who belong together, each a little over the one before. */
export const AvatarGroup = ({ className, ...props }: AvatarGroupProps) => (
  // biome-ignore lint/a11y/useSemanticElements: a fieldset is for form fields.
  <div
    role="group"
    {...props}
    data-avatar-group=""
    className={cn('flex -space-x-2 rtl:space-x-reverse', className)}
  />
)

/** Closes a group with how many more there are. */
export const AvatarGroupCount = ({
  count,
  label = `${count} more`,
  size,
  className,
  ...props
}: AvatarGroupCountProps) => (
  <span {...props} className={cn(avatarVariants({ size }), className)}>
    <span aria-hidden="true">+{count}</span>
    <span className="sr-only">{label}</span>
  </span>
)
