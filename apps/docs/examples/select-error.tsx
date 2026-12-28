import {
  Field,
  FieldError,
  FieldLabel,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@wolfje/luntra-ui'

const plans = ['Free', 'Team', 'Company']

const SelectErrorExample = () => (
  <div className="grid w-full max-w-sm gap-5">
    <Field invalid>
      <FieldLabel>Plan</FieldLabel>
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Choose one" />
        </SelectTrigger>
        <SelectContent>
          {plans.map((plan) => (
            <SelectItem key={plan} value={plan}>
              {plan}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FieldError>Choose a plan to continue.</FieldError>
    </Field>
    <Field disabled>
      <FieldLabel>Region</FieldLabel>
      <Select defaultValue="Europe">
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Europe">Europe</SelectItem>
        </SelectContent>
      </Select>
    </Field>
  </div>
)

export default SelectErrorExample
