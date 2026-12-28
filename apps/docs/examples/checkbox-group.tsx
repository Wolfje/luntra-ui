import {
  Checkbox,
  CheckboxGroup,
  Field,
  FieldItem,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@wolfje/luntra-ui'

const CheckboxGroupExample = () => (
  <Field name="show">
    <FieldSet
      render={<CheckboxGroup allValues={['drafts', 'archived']} defaultValue={['drafts']} />}
    >
      <FieldLegend variant="label">Show</FieldLegend>
      <FieldItem>
        <Checkbox parent />
        <FieldLabel>All projects</FieldLabel>
      </FieldItem>
      <FieldItem className="ml-7">
        <Checkbox value="drafts" />
        <FieldLabel>Drafts</FieldLabel>
      </FieldItem>
      <FieldItem className="ml-7">
        <Checkbox value="archived" />
        <FieldLabel>Archived</FieldLabel>
      </FieldItem>
    </FieldSet>
  </Field>
)

export default CheckboxGroupExample
