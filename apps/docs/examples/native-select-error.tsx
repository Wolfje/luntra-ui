import { Field, FieldError, FieldLabel, NativeSelect, NativeSelectOption } from '@wolfje/luntra-ui'

const NativeSelectErrorExample = () => (
  <div className="grid w-full max-w-sm gap-5">
    <Field invalid>
      <FieldLabel>Plan</FieldLabel>
      <NativeSelect defaultValue="">
        <NativeSelectOption value="" disabled>
          Choose one
        </NativeSelectOption>
        <NativeSelectOption value="team">Team</NativeSelectOption>
      </NativeSelect>
      <FieldError>Choose a plan to continue.</FieldError>
    </Field>
    <Field disabled>
      <FieldLabel>Region</FieldLabel>
      <NativeSelect>
        <NativeSelectOption>Europe</NativeSelectOption>
      </NativeSelect>
    </Field>
  </div>
)

export default NativeSelectErrorExample
