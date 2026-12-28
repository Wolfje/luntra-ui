import {
  CopyButton,
  Field,
  FieldDescription,
  FieldLabel,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@wolfje/luntra-ui'

const InputGroupTextExample = () => (
  <div className="grid w-full max-w-sm gap-5">
    <Field>
      <FieldLabel>Workspace address</FieldLabel>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput defaultValue="luntra-demo" className="pl-0.5" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.example.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <FieldDescription>The full address of your workspace.</FieldDescription>
    </Field>
    <Field>
      <FieldLabel>API key</FieldLabel>
      <InputGroup>
        <InputGroupInput readOnly defaultValue="key-demo-2048" className="font-mono" />
        <InputGroupAddon align="inline-end">
          <CopyButton
            value="key-demo-2048"
            aria-label="Copy API key"
            className="size-8 rounded-tag max-md:size-11"
          />
        </InputGroupAddon>
      </InputGroup>
    </Field>
  </div>
)

export default InputGroupTextExample
