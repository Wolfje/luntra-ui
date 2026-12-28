import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Field,
  FieldLabel,
  Input,
} from '@wolfje/luntra-ui'

const CollapsibleBasic = () => (
  <Collapsible
    defaultOpen
    className="w-full max-w-sm rounded-card border border-line bg-surface px-4 py-2"
  >
    <CollapsibleTrigger>Advanced settings</CollapsibleTrigger>
    <CollapsibleContent>
      <Field className="pt-2 pb-3">
        <FieldLabel>Web address</FieldLabel>
        <Input defaultValue="checkout-redesign" />
      </Field>
    </CollapsibleContent>
  </Collapsible>
)

export default CollapsibleBasic
