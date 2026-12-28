# 07: Field with Input

**What to build:** A developer builds a labelled input with help text and an error message from Field's parts, and screen readers announce them together. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 06 (The three install options)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] Field and Input are separate components, and together replace the design's TextField
- [x] The label, description and error are linked to the input without the developer setting ids
- [x] Vertical, horizontal and responsive layouts work as designed
- [x] Its docs page has examples, the three install options, parts and props, keyboard use and accessibility notes

## Comments

2026-12-28: Built.

- `FieldOptional` is the design's "Optional" mark. The choice cards wait for Radio Group and Checkbox.
