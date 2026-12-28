# 22: ContextMenu

**What to build:** People right-click something, or press and hold it, to see its actions. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 21 (DropdownMenu)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It has the same kinds of items as DropdownMenu
- [x] What it belongs to stays marked while it is open
- [x] On small screens it opens as a sheet with the name of the item on top
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Built from DropdownMenu's parts. Tried with a right-click, press and hold, and Shift+F10 in Chrome. `title` names the menu, and small screens show it on top.
