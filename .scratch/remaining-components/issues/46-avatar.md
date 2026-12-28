# 46: Avatar

**What to build:** A developer shows a person or team. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** None

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It shows initials when there is no photo or it fails to load
- [x] `AvatarGroup` overlaps several and shows how many more there are
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Done as `Avatar`, with `name`, `src` and `size`, plus `AvatarImage`, `AvatarFallback`, `AvatarGroup` and `AvatarGroupCount`.
