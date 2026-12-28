# 35: Autocomplete

**What to build:** People type freely and get suggestions. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 34 (Combobox)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] People can keep text that isn't in the list
- [x] The matching part of each suggestion is marked
- [x] It shares the list styles of Combobox, defined once
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: The list styles are in `src/lib/option-list.ts`, which Select and Listbox use too.
