import { Button } from '@wolfje/luntra-ui'

export default function ButtonVariants() {
  return (
    <>
      <Button>Publish</Button>
      <Button variant="secondary">Preview</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="destructive">Delete</Button>
    </>
  )
}
