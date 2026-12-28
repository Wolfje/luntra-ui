import {
  Button,
  Kbd,
  KbdGroup,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@wolfje/luntra-ui'
import { Search } from 'lucide-react'

const TooltipShortcut = () => (
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="Search" />}>
        <Search aria-hidden />
      </TooltipTrigger>
      <TooltipContent>
        Search{' '}
        <KbdGroup>
          <Kbd variant="inverse">Ctrl</Kbd>
          <Kbd variant="inverse">K</Kbd>
        </KbdGroup>
      </TooltipContent>
    </Tooltip>
  </TooltipProvider>
)

export default TooltipShortcut
