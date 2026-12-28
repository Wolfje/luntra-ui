import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@wolfje/luntra-ui'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react'

const TooltipSides = () => (
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="Top" />}>
        <ArrowUp aria-hidden />
      </TooltipTrigger>
      <TooltipContent>Top</TooltipContent>
    </Tooltip>
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="Bottom" />}>
        <ArrowDown aria-hidden />
      </TooltipTrigger>
      <TooltipContent side="bottom">Bottom</TooltipContent>
    </Tooltip>
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="Left" />}>
        <ArrowLeft aria-hidden />
      </TooltipTrigger>
      <TooltipContent side="left">Left</TooltipContent>
    </Tooltip>
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="Right" />}>
        <ArrowRight aria-hidden />
      </TooltipTrigger>
      <TooltipContent side="right">Right</TooltipContent>
    </Tooltip>
  </TooltipProvider>
)

export default TooltipSides
