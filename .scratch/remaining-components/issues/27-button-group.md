# 27: ButtonGroup

**What to build:** A developer joins buttons, menus, inputs and short text into one control. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 03 (Separator and Label), 21 (DropdownMenu), 31 (NativeSelect)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It is horizontal or vertical, and has a text part
- [x] A split button works, with a menu on its second half
- [x] On small screens every part is 48 px tall and the group stays on one line
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Built, with a separator for split buttons. NativeSelect (31) doesn't exist yet, so a group with a select is not tried. Try it when that is built.
