import { Separator } from '@wolfje/luntra-ui'

const SeparatorBasic = () => (
  <div className="w-full max-w-sm">
    <p className="font-semibold text-ui">Checkout redesign</p>
    <p className="font-normal text-ink-muted text-ui">Shared with four people.</p>
    <Separator className="my-4" />
    <p className="font-normal text-ink-muted text-ui">Last changed yesterday by Ada Moss.</p>
  </div>
)

export default SeparatorBasic
