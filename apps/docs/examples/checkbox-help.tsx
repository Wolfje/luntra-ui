import {
  Checkbox,
  CheckboxGroup,
  Field,
  FieldContent,
  FieldDescription,
  FieldItem,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@wolfje/luntra-ui'

const CheckboxHelpExample = () => (
  <Field name="messages">
    <FieldSet render={<CheckboxGroup defaultValue={['mentions']} />}>
      <FieldLegend variant="label">Send me</FieldLegend>
      <FieldItem>
        <Checkbox value="mentions" />
        <FieldContent>
          <FieldLabel>Mentions</FieldLabel>
          <FieldDescription>When someone types your name.</FieldDescription>
        </FieldContent>
      </FieldItem>
      <FieldItem>
        <Checkbox value="status" />
        <FieldContent>
          <FieldLabel>Status changes</FieldLabel>
          <FieldDescription>When a project you follow moves on.</FieldDescription>
        </FieldContent>
      </FieldItem>
    </FieldSet>
  </Field>
)

export default CheckboxHelpExample
