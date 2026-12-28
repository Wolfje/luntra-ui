# 62: OrgChart

**What to build:** People explore a tree of parts, people or steps. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 37 (Checkbox), 46 (Avatar)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It takes any depth and any number of sub-nodes, and a node can hold any content
- [x] Completing a node closes its branch and counts everything below as complete. Undoing it restores their own state
- [x] People can zoom, fit to width, and drag to move around
- [x] The keyboard reaches and works every control
- [x] On small screens it is an indented list
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Part of the main import path. On small screens it is an indented list. Checked in Chrome at desktop and phone width, in light and dark. Not tried on a real phone.
