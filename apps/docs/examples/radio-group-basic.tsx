import {
  Field,
  FieldItem,
  FieldLabel,
  FieldLegend,
  FieldSet,
  RadioGroup,
  RadioGroupItem,
} from '@wolfje/luntra-ui'

const RadioGroupBasicExample = () => (
  <Field name="access">
    <FieldSet render={<RadioGroup defaultValue="private" />}>
      <FieldLegend variant="label">Who can see it</FieldLegend>
      <FieldItem>
        <RadioGroupItem value="private" />
        <FieldLabel>Private</FieldLabel>
      </FieldItem>
      <FieldItem>
        <RadioGroupItem value="team" />
        <FieldLabel>Team</FieldLabel>
      </FieldItem>
      <FieldItem>
        <RadioGroupItem value="public" />
        <FieldLabel>Public</FieldLabel>
      </FieldItem>
    </FieldSet>
  </Field>
)

export default RadioGroupBasicExample
