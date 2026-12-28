import { Field, FieldError, FieldLabel, Textarea } from '@wolfje/luntra-ui'

const TextareaErrorExample = () => (
  <div className="grid w-full max-w-sm gap-5">
    <Field invalid>
      <FieldLabel>Reason</FieldLabel>
      <Textarea />
      <FieldError>Say why, so the team can help.</FieldError>
    </Field>
    <Field disabled>
      <FieldLabel>Locked note</FieldLabel>
      <Textarea defaultValue="Closed on 9 December." />
    </Field>
  </div>
)

export default TextareaErrorExample
