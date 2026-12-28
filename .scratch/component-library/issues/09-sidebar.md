# 09: Sidebar

**What to build:** A developer builds an app's navigation with Sidebar, including groups, sub-items and the current page. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 06 (The three install options)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It can collapse to icons, and each icon still has a name for screen readers and on hover
- [x] On mobile it opens as a drawer that works by keyboard and returns focus when it closes
- [x] The current page is marked for screen readers as well as by colour
- [x] It works with a router's own link component
- [x] Its docs page has examples, the three install options, parts and props, keyboard use and accessibility notes

## Comments

2026-12-28: Built.

- `SidebarMenuSub` holds an item with its own pages as one part, because the same pages show below the item or in a popup beside the icons.
- Control or Command with B toggles it, as in shadcn. It does nothing with `collapsible="none"` on a large screen.
- TanStack Router's links need `activeOptions={{ exact: true }}` when one page is below another.
