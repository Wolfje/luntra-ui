# 56: DatePicker

**What to build:** People pick a day, a range, or a day with a time, from a field. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 07 (Popover), 09 (Sheet), 33 (InputGroup), 55 (Calendar)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] One component has the modes `single`, `range` and `datetime`
- [x] A time can be typed or stepped by 15 minutes, and follows the 12 or 24 hour clock of the page's language
- [x] A day with a time is text such as `2026-12-28T14:30`, without a time zone (ADR-0007)
- [x] On small screens it opens as a sheet from the bottom
- [x] It works inside Field and sends its value with a form
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Tests cover the three modes, a typed and stepped time, and both clocks. Checked in Chrome at desktop and phone width, in light and dark. Not tried on a real phone.
