import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
  Field,
  FieldLabel,
  Input,
} from '@wolfje/luntra-ui'
import { useState } from 'react'

const DialogForm = () => {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('Aurora')

  const rename = (data: FormData) => {
    setName(String(data.get('name')))
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline">Rename “{name}”</Button>} />
      <DialogContent>
        <form action={rename}>
          <DialogTitle>Rename project</DialogTitle>
          <Field name="name" className="mt-5">
            <FieldLabel>Project name</FieldLabel>
            <Input defaultValue={name} required />
          </Field>
          <DialogFooter>
            <DialogClose render={<Button variant="ghost">Cancel</Button>} />
            <Button type="submit">Rename</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default DialogForm
