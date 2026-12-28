import { Calendar } from '@wolfje/luntra-ui/date-picker'

const CalendarRangeExample = () => (
  <Calendar
    mode="range"
    aria-label="Holiday"
    locale="en-GB"
    numberOfMonths={2}
    defaultValue={{ from: '2026-12-22', to: '2027-01-05' }}
  />
)

export default CalendarRangeExample
