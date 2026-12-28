import { Listbox, ListboxItem, ListboxLabel, ListboxList } from '@wolfje/luntra-ui'
import { useState } from 'react'

const labels = ['Design', 'Mobile', 'Research', 'Accessibility', 'Billing', 'Security']

const ListboxMultipleExample = () => {
  const [value, setValue] = useState(['Design', 'Research'])

  return (
    <Listbox multiple value={value} onValueChange={setValue}>
      <div className="w-full max-w-60">
        <ListboxLabel>Labels</ListboxLabel>
        <ListboxList>
          {labels.map((label) => (
            <ListboxItem key={label} value={label}>
              {label}
            </ListboxItem>
          ))}
        </ListboxList>
        <p role="status" className="mt-1.5 text-caption text-ink-muted">
          {value.length} chosen.
        </p>
      </div>
    </Listbox>
  )
}

export default ListboxMultipleExample
