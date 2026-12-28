import {
  Button,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from '@wolfje/luntra-ui'

const PopoverSide = () => (
  <Popover>
    <PopoverTrigger render={<Button variant="outline">Who can see this?</Button>} />
    <PopoverContent side="right" align="start">
      <PopoverTitle>Everyone in Acme</PopoverTitle>
      <PopoverDescription>People outside your workspace need an invite.</PopoverDescription>
    </PopoverContent>
  </Popover>
)

export default PopoverSide
