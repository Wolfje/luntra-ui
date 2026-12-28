# 08: Dialog

**What to build:** A developer opens a Dialog from any trigger, and people can use it fully by keyboard. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 06 (The three install options)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It is made of separate named parts, built on Base UI's Dialog
- [x] Focus moves into the dialog, stays there and returns to the trigger when it closes
- [x] Escape closes it, and its title and description are announced
- [x] Its docs page has examples, the three install options, parts and props, keyboard use and accessibility notes

## Comments

2026-12-28: Built.

- The footer's main button goes last. On small screens it moves to the top.
