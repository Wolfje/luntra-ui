import { Card, CardContent } from '@wolfje/luntra-ui'
import { Check, X } from 'lucide-react'
import type { ReactNode } from 'react'

interface PartProps {
  children: ReactNode
}

/** A good and a bad way to do something, next to each other. */
export const Rule = ({ children }: PartProps) => (
  <div className="mt-4 grid grid-cols-2 gap-4 max-md:grid-cols-1">{children}</div>
)

const heading = 'flex items-center gap-1.5 font-semibold text-ui [&_svg]:size-4'
const sample = 'flex min-h-12 flex-wrap items-center gap-3'

export const Do = ({ children }: PartProps) => (
  <Card>
    <CardContent className="grid content-start gap-4">
      <span className={`${heading} text-success`}>
        <Check aria-hidden="true" />
        Do
      </span>
      <div className={sample}>{children}</div>
    </CardContent>
  </Card>
)

export const Dont = ({ children }: PartProps) => (
  <Card>
    <CardContent className="grid content-start gap-4">
      <span className={`${heading} text-danger`}>
        <X aria-hidden="true" />
        Don’t
      </span>
      <div className={sample}>{children}</div>
    </CardContent>
  </Card>
)
