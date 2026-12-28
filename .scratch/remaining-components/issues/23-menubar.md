# 23: Menubar

**What to build:** People reach all commands of an app from a bar of menus. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 21 (DropdownMenu)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] Once one menu is open, pointing at the next opens it
- [x] Left and Right move between the menus
- [x] On small screens the menus share the width and open as a sheet
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Built from DropdownMenu's parts.
