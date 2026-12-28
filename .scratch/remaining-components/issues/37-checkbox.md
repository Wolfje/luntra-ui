# 37: Checkbox

**What to build:** People pick any number of options. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** None

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It has a mixed state, and CheckboxGroup is part of it, with a checkbox that selects all
- [x] `FieldChoice`, the selectable card, is added to Field and works with it
- [x] The whole row can be pressed on small screens
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: FieldItem was added to Field as well, for a checkbox or radio with its own label. On small screens its whole row can be pressed.
