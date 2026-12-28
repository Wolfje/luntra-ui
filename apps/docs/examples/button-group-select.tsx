import { ButtonGroup, Input, NativeSelect, NativeSelectOption } from '@wolfje/luntra-ui'

const ButtonGroupSelectExample = () => (
  <ButtonGroup aria-label="Phone number">
    <NativeSelect aria-label="Country code" defaultValue="+31">
      <NativeSelectOption>+31</NativeSelectOption>
      <NativeSelectOption>+44</NativeSelectOption>
      <NativeSelectOption>+351</NativeSelectOption>
    </NativeSelect>
    <Input aria-label="Number" type="tel" defaultValue="6 1234 5678" />
  </ButtonGroup>
)

export default ButtonGroupSelectExample
