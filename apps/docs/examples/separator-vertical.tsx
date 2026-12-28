import { Separator } from '@wolfje/luntra-ui'

const SeparatorVertical = () => (
  <div className="flex h-5 items-center gap-3 font-normal text-ui">
    <span>14 files</span>
    <Separator orientation="vertical" />
    <span>4 people</span>
    <Separator orientation="vertical" />
    <span>Due 11 January</span>
  </div>
)

export default SeparatorVertical
