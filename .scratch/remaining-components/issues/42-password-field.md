# 42: PasswordField

**What to build:** People type a password and can show it. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 33 (InputGroup)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] People can paste, and password managers can fill it in
- [x] A list of rules shows which ones are met, also to screen readers
- [x] It is marked as a preview component in its docs and code, because Base UI still has it in preview
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Marked as a preview in the docs and with `@beta` in the code. PasswordFieldRules is part of it.
