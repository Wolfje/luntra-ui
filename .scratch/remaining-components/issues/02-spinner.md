# 02: Spinner

**What to build:** A developer shows that something is loading, on its own or inside a control. Button uses it for `loading` instead of its own copy. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** None

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It has a small, default and large size, and takes the colour of the text around it
- [x] On its own it tells screen readers that something is loading. Inside a busy button it is silent
- [x] It stops turning when someone prefers reduced motion
- [x] A loading Button looks and behaves as before, and its tests still pass
- [x] Adding Button with the shadcn command also adds Spinner
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Built. The sizes are 16, 24 and 32 pixels. With less motion it fades instead of standing still, as in the approved design. That now goes for a loading Button too.
