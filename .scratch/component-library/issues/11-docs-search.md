# 11: Docs search

**What to build:** A reader opens search from the header or with a keyboard shortcut, types, and goes to the page they want.

**Blocked by:** 07 (Field with Input), 08 (Dialog), 10 (Docs layout built with Luntra)

**Status:** resolved

- [x] Search covers every docs page and runs in the browser, with no server
- [x] It opens in Luntra's Dialog and uses Luntra's Input
- [x] Results can be reached and opened by keyboard, and the number of results is announced
- [x] It has clear states for loading, no results and failure to load
- [x] It works in the static build under `/luntra-ui/`

## Comments

2026-12-28: Built.

- The index is saved as `search.json` in the static build, and the browser searches in it.
