# 06: The three install options

**What to build:** On a component page, a reader picks how to install it: Command (shown first), Manual or Package. The site remembers their choice on the next page. The Button and Tabs pages both use it.

**Blocked by:** 05 (Tabs)

**Status:** resolved

- [x] Command shows the shadcn command with the full address, with a choice of pnpm, npm, yarn or bun
- [x] Manual lists the libraries to install and shows the component's real source, with the path to save it to
- [x] Package shows how to install `@wolfje/luntra-ui`, and the import line
- [x] Every command and code block can be copied, by keyboard too, and copying is announced to screen readers
- [x] The install option and package manager are remembered between pages and visits
- [x] The commands and source come from the registry, so adding a component needs no extra writing
- [x] The options are built with Luntra's Tabs
- [x] Following each of the three options for Button in a fresh app works. Package is tried with the locally packed package, because nothing is on npm yet

## Comments

2026-12-28: Built.

- Each option was followed for Button in a fresh app, and it works.
