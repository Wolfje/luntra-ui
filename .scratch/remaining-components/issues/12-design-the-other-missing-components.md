# 12: Design the other missing components

**What to build:** Lex can see and approve every component that the later groups need and the design lacks, on the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a) page. It can be done alongside the other tickets, and blocks only the components it covers.

**Blocked by:** 01 (Design Sheet and Kbd)

**Status:** resolved

- [x] Group 2: ContextMenu, Menubar, NavigationMenu and ScrollArea
- [x] Group 3: NumberField, PasswordField, OTPField, Autocomplete, Listbox, and Select's open list
- [x] Group 4: Meter
- [x] Group 5: Calendar and DatePicker with a range, and with a time
- [x] All are drawn in light and dark, on desktop and mobile, and pass the contrast check
- [x] Lex has approved them

## Comments

2026-12-28: Lex approved all of these designs. The source is in the project's shared files under `luntra-ui/source/`: `menus.mjs` (ContextMenu, Menubar, NavigationMenu, ScrollArea), `inputs.mjs` (NumberField, PasswordField, OTPField, Select, Autocomplete, Listbox, Meter) and `dates.mjs` (Calendar, DatePicker). The demo behaviour is in the `.js` file of the same name.

- DatePicker is one component with a mode: day, range or datetime. It opens as a sheet at the bottom on phones.
- ScrollArea always shows its bars on desktop, and only while scrolling on phones.
- Select's list opens under the field on every device.
