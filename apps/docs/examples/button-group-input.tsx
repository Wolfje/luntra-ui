import { Button, ButtonGroup, ButtonGroupText, CopyButton, Input } from '@wolfje/luntra-ui'
import { Search } from 'lucide-react'

const ButtonGroupInput = () => (
  <div className="grid w-full max-w-md grid-cols-1 gap-5">
    <ButtonGroup aria-label="Search projects" className="flex">
      <Input type="search" placeholder="Search projects" aria-label="Search projects" />
      <Button variant="outline" size="icon" aria-label="Search">
        <Search aria-hidden />
      </Button>
    </ButtonGroup>
    <ButtonGroup aria-label="Workspace address" className="flex">
      <ButtonGroupText>https://</ButtonGroupText>
      <Input defaultValue="acme.example.com" aria-label="Workspace address" />
      <CopyButton
        value="https://acme.example.com"
        variant="outline"
        aria-label="Copy the address"
      />
    </ButtonGroup>
  </div>
)

export default ButtonGroupInput
