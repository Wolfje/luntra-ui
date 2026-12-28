# 02: All tokens in light and dark

**What to build:** Every role, scale, text style, radius and shadow in the design works as a Tailwind class, and adding the `dark` class to an ancestor switches them all. The theme file from the design uses `data-theme` and follows the system setting, so it has to change first (ADR-0005). The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 01 (Use Button from the package)

**Status:** resolved

- [x] Every token in the design is available under its Luntra name, with no shadcn aliases (ADR-0002)
- [x] The `dark` class works on the whole page and on one section of a page
- [x] Without the class, Luntra stays light on a computer set to dark
- [x] A test checks every contrast pair from the design in light and dark, and fails when a colour drops below its minimum
- [x] Button uses roles only, never a scale directly

## Comments

2026-12-28: Built.

- Every token of the design is in the theme, and a test checks the contrast of each pair in light and dark.
