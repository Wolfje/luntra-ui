# 64: MarkdownEditor

**What to build:** People write Markdown with formatting buttons and a live preview. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 06 (Tooltip), 11 (Toolbar), 25 (Toggle), 28 (SegmentedControl), 63 (Markdown)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It has the views write, split and preview, and both sides scroll together in split
- [x] The buttons show the format at the cursor, and pressing again removes it
- [x] The developer chooses which buttons show
- [x] Undo in the browser still works after a button is used
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Undo and redo were tried in Chrome after using the buttons. Checked in Chrome at desktop and phone width, in light and dark. Not tried on a real phone.
