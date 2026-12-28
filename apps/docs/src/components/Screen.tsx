import { buttonVariants } from '@wolfje/luntra-ui'
import { Maximize2 } from 'lucide-react'
import type { ReactNode } from 'react'
import { Example } from './Example'

interface ScreenProps {
  /** The address after `/examples/`. Its code is in `examples/screen-<name>.tsx`. */
  name: string
  title: string
  /** The code. The MDX build fills it in. */
  children?: ReactNode
}

/** An example of a whole screen in a frame, with its code and a link to see it alone. */
export const Screen = ({ name, title, children }: ScreenProps) => {
  const address = `${import.meta.env.BASE_URL}examples/${name}`
  return (
    <Example name={`screen-${name}`}>
      <div className="grid w-full gap-4">
        <iframe
          src={address}
          title={title}
          loading="lazy"
          className="h-150 w-full rounded-control border border-line bg-canvas"
        />
        <a
          href={address}
          className={buttonVariants({ variant: 'outline', className: 'justify-self-center' })}
        >
          <Maximize2 aria-hidden="true" />
          Open {title.toLowerCase()} on its own
        </a>
      </div>
      {children}
    </Example>
  )
}
