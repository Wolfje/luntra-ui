import { Label } from '@wolfje/luntra-ui'

const LabelWrapping = () => (
  <Label className="cursor-pointer gap-2.5 max-md:min-h-12">
    <input type="checkbox" defaultChecked className="size-4 accent-primary" />
    Send me a copy
  </Label>
)

export default LabelWrapping
