# 01: Setup, and shorter Manual tabs

**What to build:** A developer adds `@luntra-ui/setup` once, and then adds components that hold only their own code. Someone who copies by hand gets a list of what to install first, instead of every file at once. GitHub issue 10.

**Blocked by:** None

**Status:** resolved

- [x] In a fresh Vite app, adding `@luntra-ui/setup` and then `@luntra-ui/button` gives a Button with the right colours and fonts on the right page colour
- [x] In an app that has a shadcn theme, Setup replaces the clashing colours, such as `primary`, as adding the theme does now
- [x] No component lists the theme or `cn` as something it needs. `@luntra-ui/theme` is gone, and the message after adding a component names Setup
- [x] The registry page has a step for Setup, before the first component, and its separate font and page colour steps are gone. The package page keeps them
- [x] The copy-by-hand section shows everything that Setup adds, with the libraries to install
- [x] The Manual tab says what to install first, with links: Setup, then every component it needs, in install order
- [x] The Manual tab lists only the libraries that Setup and the linked components don't bring, and leaves the step out if there are none
- [x] The Manual tab shows the component's own files and the helpers it imports. DataTable shows 4 files instead of 21
- [x] The Command tab and the home page name Setup too
- [x] Following the Manual tab of Button and of DataTable in a fresh app works
- [x] ADR-0002 points to ADR-0008 where it describes how the theme is added

## Comments

2026-12-30: Built.

- Tried with the shadcn command in a fresh Vite app and in one with a shadcn theme, and by hand for DataTable, which includes Button. The type check and build pass in all three.
- The sandbox couldn't reach ui.shadcn.com, so shadcn read its list of neutral colours from an empty stand-in. Luntra doesn't use that list.
- shadcn asks before Setup replaces CSS variables, and its default answer is no. The page tells people to answer `y`.
