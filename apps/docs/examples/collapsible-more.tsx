import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@wolfje/luntra-ui'
import { useState } from 'react'

const more = ['Budget 2027', 'Research notes', 'Meeting notes']

const CollapsibleMore = () => {
  const [open, setOpen] = useState(false)
  return (
    <div className="w-full max-w-sm font-normal text-ui">
      <p className="flex h-10 items-center">Launch plan</p>
      <p className="flex h-10 items-center">Homepage</p>
      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleContent>
          {more.map((file) => (
            <p key={file} className="flex h-10 items-center">
              {file}
            </p>
          ))}
        </CollapsibleContent>
        <CollapsibleTrigger className="text-primary-ink">
          {open ? 'Show fewer' : `Show ${more.length} more`}
        </CollapsibleTrigger>
      </Collapsible>
    </div>
  )
}

export default CollapsibleMore
