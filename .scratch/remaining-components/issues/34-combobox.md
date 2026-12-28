# 34: Combobox

**What to build:** People find an option by typing, and pick one or several. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 07 (Popover), 33 (InputGroup)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It filters as people type, has groups, and shows several choices as chips
- [x] It can open from a button, with the search inside the panel
- [x] People can add an option that isn't in the list, if the developer allows it
- [x] It works inside Field and sends its value with a form
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: New options go through `onCreate` and a ComboboxCreate part. On phones the list stays with its field.
