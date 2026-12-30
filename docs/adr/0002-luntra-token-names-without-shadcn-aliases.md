# Use Luntra token names, without shadcn aliases

Colour tokens keep the names from the design (`canvas`, `ink`, `on-primary`), and we do not ship aliases for shadcn's names (`background`, `foreground`, `primary-foreground`). We considered aliases, and renaming everything to shadcn's names, but chose one clean vocabulary.

## Consequences

- Other shadcn components in the same app do not pick up the Luntra colours by themselves.
- Some names exist in both systems, such as `primary`, `sidebar` and `chart-1`. Adding Luntra's Setup with the shadcn command replaces the app's own values for these without asking. We accept that, because people who install a theme mostly want its colours, and the docs warn about it. We considered renaming the clashing tokens or prefixing all of them.
- The shadcn command only replaces those values when the item with the theme is itself added. Adding a component keeps the app's own `primary` next to Luntra's `primary-hover`, which don't match. So the theme comes only with Setup, which every app adds first (ADR-0008).
