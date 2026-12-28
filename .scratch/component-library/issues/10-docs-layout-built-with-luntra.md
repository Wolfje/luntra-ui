# 10: Docs layout built with Luntra

**What to build:** A reader moves around the docs with a header, Sidebar navigation and a table of contents, on desktop and mobile, and can switch between light and dark.

**Blocked by:** 09 (Sidebar)

**Status:** resolved

- [x] The navigation comes from the docs content, so a new page appears by itself
- [x] The header, navigation, table of contents and page links use Luntra components wherever one exists
- [x] The light and dark switch uses the `dark` class, remembers the choice, starts from the system setting, and causes no flash on loading
- [x] It works on mobile, with the navigation in Sidebar's drawer
- [x] A skip link and page landmarks are in place, and the layout passes a `vitest-axe` check
- [x] The static build still works under `/luntra-ui/`

## Comments

2026-12-28: Built.

- Built with ticket 11. A new page appears in the navigation by itself. Folders under `content/docs` are its groups.
