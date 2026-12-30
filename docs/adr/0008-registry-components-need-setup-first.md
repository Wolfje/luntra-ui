# Components in the registry need Setup first

A component in the registry no longer brings the theme or `cn` with it. People add `@luntra-ui/setup` once, and it holds the theme, the fonts, the page colours, `cn` and its libraries. We considered letting every component keep bringing the theme and `cn`, which works without a first step, and letting every component bring all of Setup, which would change the fonts and page colours of an app that only wanted one Button.

## Consequences

- A component added without Setup fails on the missing `cn` and has no colours, so every place that shows how to add one has to name Setup first.
- The shadcn command no longer adds Luntra colours to an app that has a shadcn theme until the app adds Setup.
