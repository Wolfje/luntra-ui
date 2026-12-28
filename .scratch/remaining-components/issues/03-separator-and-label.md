# 03: Separator and Label

**What to build:** A developer divides content with a line, and names a control without needing a whole Field. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** None

**Status:** resolved

- [x] They match the design in light and dark, on desktop and mobile
- [x] Their tests pass, including a `vitest-axe` check of each main state
- [x] They work from the package and after the shadcn command
- [x] Separator is horizontal or vertical, built on Base UI's Separator
- [x] Label names a control through `htmlFor` or by wrapping it
- [x] FieldLabel and Label share one look, defined once
- [x] Each has its own folder, tests, registry file and docs page

## Comments

2026-12-28: Built. FieldLabel takes its look from Label, so adding Field with the shadcn command also adds Label.
