import { Input } from '@wolfje/luntra-ui'

export default function InputBasic() {
  return (
    <Input
      type="search"
      aria-label="Search projects"
      placeholder="Search projects"
      className="max-w-sm"
    />
  )
}
