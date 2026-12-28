# 08: Collapsible

**What to build:** A developer hides and shows part of a page from a button. Sidebar uses it for its sub-menus. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** None

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It can start open, and an app can control it
- [x] The button tells screen readers whether the content is open
- [x] The height animates, except when someone prefers reduced motion
- [x] Expanded Sidebar uses it for sub-menus, and its tests still pass
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Built. The arrow can be replaced or left out with `icon`.
