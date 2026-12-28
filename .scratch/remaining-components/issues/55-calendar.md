# 55: Calendar

**What to build:** People pick a day or a range from a month. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** None

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It is built on React DayPicker, and has its own import path with DatePicker
- [x] Values are text such as `2026-12-28`, and a range is `from` and `to` (ADR-0007)
- [x] Days can be switched off, and it can show two months
- [x] The first day of the week follows the page's language
- [x] A test covers people in different time zones
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Built on React DayPicker 10. One month shows on small screens, also when you ask for two. Checked in Chrome at desktop and phone width, in light and dark. Not tried on a real phone.
