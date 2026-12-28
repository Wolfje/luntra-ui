import { Field, FieldDescription, FieldLabel, Textarea } from '@wolfje/luntra-ui'

const TextareaBasicExample = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel>Notes</FieldLabel>
    <Textarea defaultValue="Ship after the design review." />
    <FieldDescription>Only your team sees this.</FieldDescription>
  </Field>
)

export default TextareaBasicExample
