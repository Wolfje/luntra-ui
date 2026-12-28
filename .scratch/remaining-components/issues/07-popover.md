# 07: Popover

**What to build:** A developer opens a small panel with any content from a button. Sidebar uses it for the pages of a collapsed item. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** None

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] Focus moves into it when it opens and back to the button when it closes
- [x] Escape or a click outside closes it
- [x] It stays within the screen, and its side and alignment can be set
- [x] Collapsed Sidebar uses it for sub-menus, and its tests still pass
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Built. On small screens it is as wide as the screen allows.
