import {
  Field,
  FieldDescription,
  FieldLabel,
  NativeSelect,
  NativeSelectOption,
} from '@wolfje/luntra-ui'

const NativeSelectBasicExample = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel>Role</FieldLabel>
    <NativeSelect defaultValue="editor">
      <NativeSelectOption value="viewer">Viewer</NativeSelectOption>
      <NativeSelectOption value="editor">Editor</NativeSelectOption>
      <NativeSelectOption value="admin">Admin</NativeSelectOption>
    </NativeSelect>
    <FieldDescription>Editors can publish.</FieldDescription>
  </Field>
)

export default NativeSelectBasicExample
