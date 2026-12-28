import {
  Button,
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

const sides = ['left', 'right', 'top', 'bottom'] as const

const SheetSides = () => (
  <>
    {sides.map((side) => (
      <Sheet key={side} side={side}>
        <SheetTrigger render={<Button variant="outline">From the {side}</Button>} />
        <SheetContent>
          <SheetHeader>
            <SheetTitle>From the {side}</SheetTitle>
            <SheetDescription>Swipe it back to the {side} to close it.</SheetDescription>
          </SheetHeader>
          <SheetBody>The content scrolls between the header and the buttons.</SheetBody>
          <SheetFooter>
            <SheetClose render={<Button>Done</Button>} />
          </SheetFooter>
        </SheetContent>
      </Sheet>
    ))}
  </>
)

export default SheetSides
