# Dates and times are text without a time zone

Calendar and DatePicker take and return plain text: `2026-12-28` for a day, and `2026-12-28T14:30` for a day with a time. They never convert between time zones. We considered JavaScript `Date` objects in the viewer's zone, with an optional time zone setting, because most date pickers work that way. We chose text because a `Date` is a moment, not a day: the same value can fall on a different day for someone else, which is a common source of bugs.

## Consequences

- What someone picks is exactly what the app receives, wherever they are.
- An app that needs a real moment, such as the start of an international call, adds the time zone itself. The docs show how.
- React DayPicker works with `Date` objects, so Calendar converts at its edges.
