# 01: Use Button from the package

**What to build:** A developer installs the built package in a Tailwind v4 app, imports Button and sees it styled as designed. This ticket sets up the pnpm workspace, the Vite library build, Vitest with `vitest-axe`, and Biome. It includes only the tokens Button needs. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** None (can start immediately)

**Status:** resolved

- [x] Installing, building, testing, type checking and code checking each run with one command from the repo root
- [x] A small test app outside the workspace installs the packed package and shows Button with the right styles
- [x] Button has the design's variants, sizes, loading and disabled states, and an icon size that replaces the design's IconButton
- [x] Button uses Base UI and its `render` prop, and works with React 19
- [x] Button's folder holds its component file and its test file, named in Pascal case
- [x] Button's tests include `vitest-axe`, and its matcher passes type checking on the current Vitest
- [x] An icon-only Button without an accessible name fails the axe test

## Comments

2026-12-28: Built. Notes for later tickets:

- Variants are `default`, `outline`, `ghost` and `destructive`, and sizes are `sm`, `default`, `lg` and `icon`, with shadcn's names. They were `primary`, `secondary`, `danger` and `md` at first.
- For a link that looks like a button, use `buttonVariants` on the link. Base UI gives a link rendered through Button the role of a button.
- Ticket 02: each new text size, radius or easing name in the theme must also be listed in `cn`, or the class merging can drop it.
- Ticket 03: an app's own shadcn `cn` doesn't know those names, so the registry item has to deal with that.
