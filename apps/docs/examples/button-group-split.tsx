import {
  Button,
  ButtonGroup,
  ButtonGroupSeparator,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@wolfje/luntra-ui'
import { Calendar, ChevronDown, Save } from 'lucide-react'

const ButtonGroupSplit = () => (
  <ButtonGroup aria-label="Publish">
    <Button>Publish now</Button>
    <ButtonGroupSeparator />
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button size="icon" aria-label="More ways to publish" />}>
        <ChevronDown aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem>
          <Calendar aria-hidden />
          Schedule
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Save aria-hidden />
          Save draft
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  </ButtonGroup>
)

export default ButtonGroupSplit
