# 04: Kbd

**What to build:** A developer shows a keyboard shortcut in a menu, a button or text. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 01 (Design Sheet and Kbd)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It shows one key or a combination
- [x] A screen reader reads the shortcut in a sensible way
- [x] The docs site's search button shows its shortcut with it, except on small screens
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Built. Search shows ⌘ on a Mac and Ctrl elsewhere. Its keys are hidden from screen readers there, because the button already has `aria-keyshortcuts`.
