import { Input, Label } from '@wolfje/luntra-ui'

const LabelBasic = () => (
  <div className="grid w-full max-w-sm gap-1.5">
    <Label htmlFor="label-project">Project name</Label>
    <Input id="label-project" defaultValue="Mobile onboarding" />
  </div>
)

export default LabelBasic
