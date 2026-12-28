# 32: Select

**What to build:** People choose from a list that looks the same on every device. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 03 (Separator and Label)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It has shadcn's part names, with groups, labels, and options with an icon or extra text
- [x] Typing a letter jumps to an option
- [x] The list opens under the field on every device
- [x] It works inside Field and sends its value with a form
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: `items` on Select links values to labels, as Base UI needs. SelectItem has a `description`.
