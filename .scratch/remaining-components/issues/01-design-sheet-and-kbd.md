# 01: Design Sheet and Kbd

**What to build:** Lex can see and approve Sheet and Kbd on the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a) page. The design draws only the Sidebar's drawer and the menu sheet, and shows shortcuts as plain text.

**Blocked by:** None

**Status:** resolved

- [x] Sheet is shown opening from the left, right, top and bottom, with a title, content and buttons
- [x] Kbd is shown alone, as a combination of keys, and inside a menu and a button
- [x] Both are drawn in light and dark, on desktop and mobile
- [x] Every colour pair they use passes the contrast check
- [x] Lex has approved both

## Comments

2026-12-28: Lex approved both designs, so tickets 04 and 09 are no longer blocked. The source is `sheet.mjs` (classes and markup) and `sheet.js` (demo behaviour), in the project's shared files under `luntra-ui/source/`. The classes use the data attributes and swipe variables of Base UI's Drawer.
