# 10: AlertDialog

**What to build:** A developer asks people to confirm something they can't easily undo, such as deleting a project. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** None

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It closes only through its buttons or Escape, not through a click outside
- [x] It has the same parts as Dialog, plus action and cancel buttons
- [x] Dialog and AlertDialog share one look, defined once
- [x] On small screens it is a sheet at the bottom, with the main button on top
- [x] The docs say when to use it instead of Dialog
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Built. It is made of Dialog's own parts. AlertDialogAction closes at once, and the docs show how to wait for an answer first.
