# 60: StatTile

**What to build:** A developer shows one number with its change and trend. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** None

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It draws its own small line, so it needs no chart library
- [x] The developer says whether up is good, and the change has an arrow as well as a colour
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Draws its own line, and is part of the main import path. Checked in Chrome at desktop and phone width, in light and dark. Not tried on a real phone.
