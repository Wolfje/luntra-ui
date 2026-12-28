# 11: Toolbar

**What to build:** A developer groups buttons, toggles and inputs in one bar that takes a single Tab stop. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 03 (Separator and Label)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] Arrow keys move between its items, and Tab leaves it
- [x] It is horizontal or vertical, with groups and separators
- [x] It works with Luntra's Button and Input
- [x] When it doesn't fit on a small screen, it scrolls sideways
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Built. `ToolbarItem` puts a control with its own look, such as a Button, in the bar. The examples use `aria-pressed` until Toggle exists (ticket 25).
