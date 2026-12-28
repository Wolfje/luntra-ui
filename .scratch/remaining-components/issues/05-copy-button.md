# 05: CopyButton

**What to build:** A developer adds a button that copies text and says that it did. The docs site uses it on every code block instead of its own. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** None

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It copies a given text, and shows a tick for two seconds
- [x] Screen readers hear that it was copied, or that copying failed
- [x] It takes Button's variants and sizes, and needs a label
- [x] The docs site's code blocks use it, and copying from them works as before
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Built. When copying fails, the icon also turns into a cross for two seconds. The design only had a message for screen readers.
