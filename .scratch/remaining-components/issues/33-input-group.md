# 33: InputGroup

**What to build:** A developer puts icons, short text and small buttons inside a field. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 05 (CopyButton), 30 (Textarea)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It holds an input or a textarea, with parts at the start, the end or below
- [x] A click on an icon or text moves to the input
- [x] It shows an error and works inside Field
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Combobox, Autocomplete, NumberField and PasswordField share its frame.
