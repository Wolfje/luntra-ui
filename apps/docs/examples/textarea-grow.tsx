import { Field, FieldLabel, Textarea } from 'luntra-ui'

const TextareaGrowExample = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel>Message</FieldLabel>
    <Textarea autoGrow className="max-h-60" placeholder="What changed?" />
  </Field>
)

export default TextareaGrowExample
