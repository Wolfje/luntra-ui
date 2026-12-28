import { FieldOptional, Input, Label } from '@wolfje/luntra-ui'

const LabelOptional = () => (
  <div className="grid w-full max-w-sm gap-1.5">
    <Label htmlFor="label-phone">
      Phone number <FieldOptional>Optional</FieldOptional>
    </Label>
    <Input id="label-phone" type="tel" />
  </div>
)

export default LabelOptional
