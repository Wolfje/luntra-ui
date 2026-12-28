import { Search } from 'lucide-react'
import {
  Button,
  Kbd,
  KbdGroup,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from 'luntra-ui'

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
