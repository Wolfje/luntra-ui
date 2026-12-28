import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@wolfje/luntra-ui'
import { Bell, Settings } from 'lucide-react'

const TooltipBasic = () => (
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="Notifications" />}>
        <Bell aria-hidden />
      </TooltipTrigger>
      <TooltipContent>Notifications</TooltipContent>
    </Tooltip>
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="Settings" />}>
        <Settings aria-hidden />
      </TooltipTrigger>
      <TooltipContent>Settings</TooltipContent>
    </Tooltip>
  </TooltipProvider>
)

export default TooltipBasic
