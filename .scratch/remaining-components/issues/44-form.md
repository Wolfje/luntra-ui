# 44: Form

**What to build:** A developer builds a whole form that shows errors at the right fields. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 30 (Textarea), 31 (NativeSelect), 33 (InputGroup), 38 (RadioGroup), 39 (Switch)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It shows errors that come back from a server at their fields
- [x] When sending fails, focus moves to the first error
- [x] The design's complete form is an example on its docs page
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: FieldError with `match="customError"` shows messages from `validate` and from a server. The design's line “Fix 2 fields to create the project” is left out, because each field shows its error and focus goes to the first.
