import { ToggleGroup, ToggleGroupItem } from '@wolfje/luntra-ui'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const ToggleGroupText = () => (
  <ToggleGroup
    multiple
    variant="outline"
    defaultValue={['Monday', 'Wednesday', 'Friday']}
    aria-label="Repeat on"
    className="max-md:flex max-md:w-full"
  >
    {days.map((day) => (
      <ToggleGroupItem
        key={day}
        value={day}
        aria-label={day}
        disabled={day.startsWith('S')}
        className="w-11 px-0 max-md:w-auto max-md:min-w-0 max-md:flex-1"
      >
        {day[0]}
      </ToggleGroupItem>
    ))}
  </ToggleGroup>
)

export default ToggleGroupText
