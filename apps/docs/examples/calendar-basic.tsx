import { Calendar } from '@wolfje/luntra-ui/date-picker'

/** Saturday and Sunday. */
const isWeekend = (day: string) => [0, 6].includes(new Date(day).getUTCDay())

const CalendarBasicExample = () => (
  <Calendar
    aria-label="Due date"
    locale="en-GB"
    defaultValue="2026-12-17"
    min="2026-12-08"
    isDayDisabled={isWeekend}
  />
)

export default CalendarBasicExample
