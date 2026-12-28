# 16: Pagination

**What to build:** People move through the pages of a long list. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** None

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It shows the first, last and neighbouring pages, with a gap where pages are left out
- [x] It works with links and with buttons
- [x] On small screens it says "Page 2 of 9" between two buttons
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Built as one component with `page`, `total` and `onPageChange`, as in the design. `renderLink` makes the pages links.
