import {
  Field,
  FieldChoice,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
  RadioGroup,
  RadioGroupItem,
} from '@wolfje/luntra-ui'

const RadioGroupCardsExample = () => (
  <Field name="access" className="w-full max-w-lg">
    <FieldSet render={<RadioGroup defaultValue="team" />}>
      <FieldLegend variant="label">Who can see it</FieldLegend>
      <div className="grid grid-cols-2 gap-3 max-md:grid-cols-1">
        <FieldChoice>
          <RadioGroupItem value="team" />
          <FieldContent>
            <FieldLabel>Team</FieldLabel>
            <FieldDescription>Everyone in the workspace.</FieldDescription>
          </FieldContent>
        </FieldChoice>
        <FieldChoice>
          <RadioGroupItem value="private" />
          <FieldContent>
            <FieldLabel>Private</FieldLabel>
            <FieldDescription>Only people you invite.</FieldDescription>
          </FieldContent>
        </FieldChoice>
      </div>
    </FieldSet>
  </Field>
)

export default RadioGroupCardsExample
