# 05: Tabs

**What to build:** A developer can use Tabs from the package or the shadcn command, and a reader can try it on its docs page. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 03 (Add Button with the shadcn command), 04 (Button page on a static docs site)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It is made of separate named parts, built on Base UI's Tabs
- [x] Arrow keys, Home and End move between tabs
- [x] It has a docs page with examples. The install options follow in ticket 6

## Comments

2026-12-28: Built.

- Built with ticket 06.
