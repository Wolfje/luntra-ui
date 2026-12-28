import {
  Button,
  Label,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from '@wolfje/luntra-ui'
import { SlidersHorizontal } from 'lucide-react'

const options = ['Archived projects', 'Compact rows', 'Owner photos']

const PopoverBasic = () => (
  <Popover>
    <PopoverTrigger render={<Button variant="outline" />}>
      <SlidersHorizontal aria-hidden />
      Display
    </PopoverTrigger>
    <PopoverContent>
      <PopoverTitle>Display</PopoverTitle>
      <PopoverDescription>Only you see these changes.</PopoverDescription>
      <div className="mt-3 grid gap-1">
        {options.map((option) => (
          <Label key={option} className="min-h-9 cursor-pointer justify-between max-md:min-h-12">
            {option}
            <input type="checkbox" className="size-4 accent-primary" />
          </Label>
        ))}
      </div>
    </PopoverContent>
  </Popover>
)

export default PopoverBasic
