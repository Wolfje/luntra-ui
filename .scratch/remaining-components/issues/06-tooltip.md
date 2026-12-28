# 06: Tooltip

**What to build:** A developer names an icon with a tooltip. Sidebar uses it for the names beside its icons. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** None

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It opens on hover and on keyboard focus, and closes with Escape
- [x] It does not open on touch, and the docs say to give such an icon a text label or an `aria-label`
- [x] Neighbouring tooltips open without a delay once one has opened
- [x] Collapsed Sidebar uses it, looks as before, and its tests still pass
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Built. Apps put one `TooltipProvider` around everything. Sidebar has its own without a delay, which no longer reaches the rest of the page.
