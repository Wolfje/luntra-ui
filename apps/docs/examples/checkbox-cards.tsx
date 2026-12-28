import {
  Checkbox,
  CheckboxGroup,
  Field,
  FieldChoice,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@wolfje/luntra-ui'

const CheckboxCardsExample = () => (
  <Field name="extras" className="w-full max-w-lg">
    <FieldSet render={<CheckboxGroup defaultValue={['backups']} />}>
      <FieldLegend variant="label">Extras</FieldLegend>
      <div className="grid grid-cols-2 gap-3 max-md:grid-cols-1">
        <FieldChoice>
          <Checkbox value="backups" />
          <FieldContent>
            <FieldLabel>Backups</FieldLabel>
            <FieldDescription>A copy every night.</FieldDescription>
          </FieldContent>
        </FieldChoice>
        <FieldChoice>
          <Checkbox value="support" />
          <FieldContent>
            <FieldLabel>Support</FieldLabel>
            <FieldDescription>An answer within an hour.</FieldDescription>
          </FieldContent>
        </FieldChoice>
      </div>
    </FieldSet>
  </Field>
)

export default CheckboxCardsExample
