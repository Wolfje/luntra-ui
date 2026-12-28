import {
  Badge,
  Button,
  Combobox,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxSearch,
  ComboboxTrigger,
  ComboboxValue,
} from '@wolfje/luntra-ui'
import { ChevronDown, ListFilter } from 'lucide-react'

const statuses = ['Draft', 'In review', 'Live', 'Delayed', 'Failed']

const ComboboxButtonExample = () => (
  <Combobox multiple items={statuses} defaultValue={['Live', 'Delayed']}>
    <ComboboxTrigger aria-label="Filter by status" render={<Button variant="outline" />}>
      <ListFilter aria-hidden="true" />
      Status
      <ComboboxValue>
        {(chosen: string[]) => chosen.length > 0 && <Badge variant="info">{chosen.length}</Badge>}
      </ComboboxValue>
      <ChevronDown aria-hidden="true" />
    </ComboboxTrigger>
    <ComboboxContent aria-label="Status" className="w-62">
      <ComboboxSearch aria-label="Find a status" placeholder="Find a status" />
      <ComboboxEmpty />
      <ComboboxList>
        {(status: string) => (
          <ComboboxItem key={status} value={status}>
            {status}
          </ComboboxItem>
        )}
      </ComboboxList>
      <div className="border-line border-t p-1.5">
        <ComboboxClear keepMounted render={<Button variant="ghost" size="sm" className="w-full" />}>
          Clear all
        </ComboboxClear>
      </div>
    </ComboboxContent>
  </Combobox>
)

export default ComboboxButtonExample
