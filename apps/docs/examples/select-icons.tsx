import { Calendar, Columns3, List } from 'lucide-react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from 'luntra-ui'

const views = [
  { value: 'list', label: 'List', Icon: List },
  { value: 'board', label: 'Board', Icon: Columns3 },
  { value: 'calendar', label: 'Calendar', Icon: Calendar },
]

const items = views.map(({ value, label, Icon }) => ({
  value,
  label: (
    <>
      <Icon aria-hidden="true" />
      {label}
    </>
  ),
}))

const SelectIconsExample = () => (
  <Select items={items} defaultValue="board">
    <SelectTrigger aria-label="View" className="w-48">
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      {items.map(({ value, label }) => (
        <SelectItem key={value} value={value}>
          {label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
)

export default SelectIconsExample
