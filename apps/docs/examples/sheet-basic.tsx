import {
  Button,
  Label,
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@wolfje/luntra-ui'
import { ListFilter } from 'lucide-react'

const statuses = ['Live', 'In review', 'Delayed', 'Failed']

const SheetBasic = () => (
  <Sheet>
    <SheetTrigger render={<Button variant="outline" />}>
      <ListFilter aria-hidden />
      Filter
    </SheetTrigger>
    <SheetContent>
      <SheetHeader>
        <SheetTitle>Filter projects</SheetTitle>
        <SheetDescription>The list updates when you apply.</SheetDescription>
      </SheetHeader>
      <SheetBody className="grid content-start gap-1">
        {statuses.map((status) => (
          <Label key={status} className="min-h-9 cursor-pointer gap-2.5 max-md:min-h-12">
            <input type="checkbox" className="size-4 accent-primary" />
            {status}
          </Label>
        ))}
      </SheetBody>
      <SheetFooter>
        <SheetClose render={<Button variant="outline">Cancel</Button>} />
        <SheetClose render={<Button>Apply filters</Button>} />
      </SheetFooter>
    </SheetContent>
  </Sheet>
)

export default SheetBasic
