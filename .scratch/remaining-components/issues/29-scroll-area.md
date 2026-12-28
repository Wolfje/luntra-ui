# 29: ScrollArea

**What to build:** A developer makes a box that scrolls with the same thin bars in every browser. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** None

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It scrolls down, sideways or both, and can fade where more follows
- [x] Its bars stay in view on desktop, and show only while scrolling on phones
- [x] People can reach and scroll it with the keyboard
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Built. Tried with the keyboard in Chrome.
