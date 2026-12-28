import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
} from '@wolfje/luntra-ui'

const AlertDialogBasic = () => (
  <AlertDialog>
    <AlertDialogTrigger render={<Button variant="destructive">Delete project</Button>} />
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Delete “Legacy exports”?</AlertDialogTitle>
        <AlertDialogDescription>
          This removes 14 files for everyone. You cannot undo it.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Keep project</AlertDialogCancel>
        <AlertDialogAction variant="destructive">Delete project</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
)

export default AlertDialogBasic
