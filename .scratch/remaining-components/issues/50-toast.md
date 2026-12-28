# 50: Toast

**What to build:** A developer confirms an action with a short message. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 02 (Spinner)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] A `toast()` function works from anywhere, with one `Toaster` in the app
- [x] `variant` is `default`, `info`, `success`, `warning` or `destructive`
- [x] It can hold an action such as Undo, and waits while someone points at it or focuses it
- [x] Screen readers announce it, and it can be swiped away
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Done, with `toast.update`, `toast.close` and `toast.promise`. Errors are announced politely, unless `priority` is `high`. Base UI hides the close button from screen readers until someone is in the toasts (F6).
