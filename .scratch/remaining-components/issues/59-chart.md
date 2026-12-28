# 59: Chart

**What to build:** A developer shows data as lines, areas, bars, stacked bars, ranked bars or a donut. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 19 (Table), 28 (SegmentedControl), 53 (Skeleton), 54 (Empty)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It is built on Recharts and has its own import path
- [x] People can hide a series from the legend, and read the same data as a table
- [x] The arrow keys move through the values, and screen readers hear them
- [x] It has loading and empty states
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Built on Recharts 3. The arrow keys read each value aloud. Checked in Chrome at desktop and phone width, in light and dark. Not tried on a real phone.
