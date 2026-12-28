# 57: DataTable

**What to build:** People search, sort, filter and page through rows. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 07 (Popover), 09 (Sheet), 16 (Pagination), 18 (Badge), 19 (Table), 21 (DropdownMenu), 31 (NativeSelect), 33 (InputGroup), 37 (Checkbox), 53 (Skeleton), 54 (Empty)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It is built on TanStack Table and has its own import path
- [x] Each column sets its own sorting and filter
- [x] It works on rows in the browser, or tells the app which rows to load from a server
- [x] People can select rows, act on them and hide columns
- [x] It has loading and empty states
- [x] On small screens rows become cards, with buttons for Filter and Sort
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Built on TanStack Table 9. Tables on phones keep the same page size as on desktop, where the design showed five rows. Checked in Chrome at desktop and phone width, in light and dark. Not tried on a real phone.
