# 63: Markdown

**What to build:** A developer shows Markdown text in Luntra's style. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 14 (Link), 19 (Table)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It is built on react-markdown and has its own import path with MarkdownEditor
- [x] It covers headings, lists, task lists, tables, quotes and code
- [x] HTML in the text is not run
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Links open in the same tab. HTML in the text shows as text. Checked in Chrome at desktop and phone width, in light and dark. Not tried on a real phone.
