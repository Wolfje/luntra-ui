# Build the docs site from Luntra components, not the Fumadocs UI

The docs site uses Fumadocs only for content, navigation data and search (`fumadocs-core`). Every visible piece is built with Luntra components. We chose this over the ready-made `fumadocs-ui` layout, which would be live sooner, because the site is meant to be the library's first real user and to show up problems that unit tests miss.

## Consequences

- The site depends on layout components such as Sidebar, Tabs and Dialog, so those are needed early.
- We build and maintain the search dialog, table of contents and code blocks ourselves.
