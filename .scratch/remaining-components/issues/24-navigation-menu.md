# 24: NavigationMenu

**What to build:** People move around a website from the links at its top. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 08 (Collapsible), 09 (Sheet), 14 (Link)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] A group opens a panel on hover and on click
- [x] It works with a router's links and marks the current page
- [x] On small screens the links move behind a menu button, and groups open in place
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Built. On small screens the links open below the `<header>` around the menu.
