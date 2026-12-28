# 09: Sheet

**What to build:** A developer opens a panel from any edge of the screen, and people can swipe it away. Sidebar uses it as its drawer on small screens. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 01 (Design Sheet and Kbd)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It is built on Base UI's Drawer and opens from the left, right, top or bottom
- [x] A swipe towards its edge, Escape or a click outside closes it
- [x] It has header, title, description, footer and close parts, named as in Dialog
- [x] Focus stays inside while it is open and returns to the button after
- [x] Sidebar's drawer uses it, still closes when someone picks a page, and its tests still pass
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Built. Tried with touch in Chrome from all four sides. A swipe closes it past half its size, or sooner when it is fast. The close button is part of SheetHeader. The body has its own part, SheetBody, as in the design.
