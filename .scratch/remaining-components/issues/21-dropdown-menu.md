# 21: DropdownMenu

**What to build:** People open a list of actions from a button. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 03 (Separator and Label), 04 (Kbd), 09 (Sheet)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It has items, groups, labels, separators, shortcuts, tick items, choice items and sub-menus, with shadcn's part names
- [x] On small screens it opens as a sheet from the bottom, and a sub-menu takes its place with a way back
- [x] ContextMenu and Menubar can use the same item styles, defined once
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Built on Base UI's Menu. The item styles are defined here once, and ContextMenu and Menubar use its parts. The handle on small screens is only for looks: a tap outside closes the sheet, a swipe doesn't.
