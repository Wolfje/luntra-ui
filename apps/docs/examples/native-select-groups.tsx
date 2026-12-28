import {
  Field,
  FieldLabel,
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from '@wolfje/luntra-ui'

const NativeSelectGroupsExample = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel>Time zone</FieldLabel>
    <NativeSelect defaultValue="">
      <NativeSelectOption value="" disabled>
        Choose one
      </NativeSelectOption>
      <NativeSelectOptGroup label="Europe">
        <NativeSelectOption value="ams">Amsterdam</NativeSelectOption>
        <NativeSelectOption value="lon">London</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Asia">
        <NativeSelectOption value="tok">Tokyo</NativeSelectOption>
        <NativeSelectOption value="sin" disabled>
          Singapore
        </NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  </Field>
)

export default NativeSelectGroupsExample
