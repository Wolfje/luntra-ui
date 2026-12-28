import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@wolfje/luntra-ui'

export default function DialogBasic() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="destructive">Delete project</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete “Legacy exports”?</DialogTitle>
          <DialogDescription>
            This removes 14 files for everyone. You can restore them for 30 days.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary">Keep project</Button>} />
          <DialogClose render={<Button variant="destructive">Delete project</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
