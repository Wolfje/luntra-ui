# Remaining Luntra UI components

Status: ready-for-agent (confirmed by Lex on 2026-12-28)

This plan follows the first slice. The decisions in `.scratch/component-library/spec.md` still apply, and this plan replaces groups 2 to 5 of its build order. Terms are defined in `CONTEXT.md`.

## Decisions

| Topic | Decision |
| --- | --- |
| Hidden components | Spinner, Separator, Kbd, Popover, Sheet, Collapsible, AlertDialog, Label, Toolbar and CopyButton become components of their own |
| Shared code | Those come first. Button then uses Spinner, and Sidebar uses Sheet, Tooltip, Popover and Collapsible |
| Beyond the design | Add what Base UI has and the design lacks: NumberField, PasswordField, OTPField, ContextMenu, ScrollArea, Menubar, NavigationMenu, Meter, Autocomplete and Listbox |
| Missing designs | Added to the Luntra UI design page, in light and dark, on desktop and mobile. Lex approves them before they are built |
| PasswordField and Listbox | Built now and marked as preview, because Base UI still has them in preview |
| Status colours | `variant` with `info`, `success`, `warning` and `destructive` on Badge, Alert and Toast. Badge also has `default`, which is grey |
| Select | Two components: Select is Base UI's list everywhere, and NativeSelect opens the phone's own picker |
| Calendar and DatePicker | A day, a range, or a day with a time. Values are text without a time zone (ADR-0007) |
| DataTable | Sorts, filters and pages in the browser, or asks the app to load the right rows from a server |
| Release | One first release, after everything here is built |

## Build order

59 components in five groups. Designs come first where they are missing.

| Group | Components |
| --- | --- |
| 0. Designs | The ten components beyond the design, the range and time versions of Calendar and DatePicker, Sheet on each side of the screen, and Kbd |
| 1. Shared | Spinner, Separator, Kbd, Label, CopyButton, Collapsible, Popover, Tooltip, Sheet, AlertDialog, Toolbar. Then Button, Sidebar and the docs site switch to them |
| 2. Basics | Link, Breadcrumb, Pagination, Card, Badge, Table, Alert, DropdownMenu, ContextMenu, Menubar, NavigationMenu, Toggle, ToggleGroup, ButtonGroup, SegmentedControl, ScrollArea |
| 3. Forms | Textarea, NativeSelect, Select, InputGroup, Combobox, Autocomplete, Listbox, Checkbox, RadioGroup, Switch, Slider, NumberField, PasswordField, OTPField, Form. Forms guide |
| 4. Display and feedback | Avatar, Item, Accordion, HoverCard, Toast, Progress, Meter, Skeleton, Empty |
| 5. Heavy | Calendar, DatePicker, DataTable, Chart, StatTile, OrgChart, Markdown, MarkdownEditor. Data table and chart guides, and the example screens |

After group 5: the remaining docs pages, then publishing to npm and GitHub Pages.

Tickets: 02 to 11 for group 1, 14 to 29 for group 2, 30 to 45 for group 3, 46 to 54 for group 4, 55 to 65 for group 5, and 66 to 68 for the release. Ticket 13 gives eight shared components their own entry on the design page.

Group 0 is finished: Lex approved every missing design on 2026-12-28. Tickets 01 and 12 say where the source is and what it settled.

A component is done under the same rule as before: it matches the design in light and dark, on desktop and mobile, its tests pass, it installs in all three ways, and its docs page is finished, including its data attributes.

## Defaults not discussed

Lex has not been asked about these.

**Parts**
- `AvatarGroup` is part of Avatar, `FieldChoice` of Field, and `CheckboxGroup` of Checkbox.
- Form is included, because it is in Base UI and Field already works with it.
- `OTPField` keeps Base UI's name. shadcn's `InputOTP` is named after another library.

**Behaviour**
- Sheet uses Base UI's Drawer, so people can swipe it away. It opens from any side.
- DropdownMenu, ContextMenu and Menubar open as a sheet on phones, as designed. Combobox stays under its field.
- Tooltip shows nothing on touch, as designed.
- AlertDialog closes only through its buttons or Escape.
- Toast has a `toast()` function that works anywhere, as designed, with one `Toaster` in the app.
- A range is two texts, `from` and `to`. The first day of the week and the 12 or 24 hour clock follow the page's language.

**Packaging**
- Calendar and DatePicker share a separate import path. StatTile draws its own small line, so it stays in the main path without Recharts.
- As each component is finished, the docs site replaces its own version with it, such as its tables, links, search and copy button.
