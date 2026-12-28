# 04: Button page on a static docs site

**What to build:** A reader opens a Button page with a live example and its code. The site is built with TanStack Start and `fumadocs-core` as static files, and works under `/luntra-ui/`. The layout can stay plain, because ticket 10 replaces it. If the static build can't be made to work, stop and report that before building further pages.

**Blocked by:** 02 (All tokens in light and dark)

**Status:** resolved

- [x] The docs app builds to static files that a plain file server can serve under `/luntra-ui/`
- [x] Opening a page directly, reloading it and following links all work under that path, with no missing files
- [x] The Button page is written in MDX and uses Button from the workspace package
- [x] Each example is one file that the page both runs and shows as code
- [x] The site does not depend on `fumadocs-ui` (ADR-0001)

## Comments

2026-12-28: Built.

- The site needs the library's build, so `pnpm dev`, `pnpm test` and `pnpm typecheck` build it first.
