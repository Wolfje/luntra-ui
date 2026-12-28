# 41: NumberField

**What to build:** People type a number or step it up and down. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 03 (Separator and Label), 33 (InputGroup)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It keeps to a lowest and highest value, and can show a currency or unit
- [x] Holding a button keeps counting, and dragging the label changes the value
- [x] On small screens it opens the number keyboard
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Dragging the label was tried in Chrome.
