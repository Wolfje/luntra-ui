# 47: Item

**What to build:** A developer shows one person, file or setting in a row. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 03 (Separator and Label), 46 (Avatar)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It has shadcn's part names, and a group with lines between the rows
- [x] The whole row can be a link or a button
- [x] Sidebar's example uses it for the signed-in person
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Done with shadcn's part names. `ItemGroup` draws the lines itself, so `ItemSeparator` is only for rows outside a group. Sidebar's example uses it for the signed-in person, also in the rail and the drawer.
