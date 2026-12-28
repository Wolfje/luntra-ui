# 19: Table

**What to build:** A developer shows rows of the same kind of thing. The docs site uses it for all its tables. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** None

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It has shadcn's part names, and a row can be marked as selected
- [x] On small screens each row becomes a two-line item, as designed, or the table scrolls sideways if the developer chooses that
- [x] The docs site uses it instead of its own table
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Built. `mobile` is `stack` or `scroll`. The docs site uses it for all its tables, the ones on the Tokens page included.
