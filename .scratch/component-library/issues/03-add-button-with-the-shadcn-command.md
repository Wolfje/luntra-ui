# 03: Add Button with the shadcn command

**What to build:** A developer runs the shadcn command with the address of Button's registry item, served locally for now. The command copies Button, the theme and the shared helpers into their app, and Button looks and behaves the same as in the package.

**Blocked by:** 02 (All tokens in light and dark)

**Status:** resolved

- [x] Button's folder has its own `registry.json`, and the package's main `registry.json` includes it
- [x] One command builds the registry files, and the shadcn registry check passes
- [x] In a fresh Tailwind v4 app, the command creates `components/ui/button.tsx` with imports that work, and the app builds
- [x] The Luntra theme is added in the same step, including the `dark` class behaviour
- [x] The package and the registry use the same source file, with no hand-made copy
- [x] Adding it to an app that already has a shadcn theme is tried out, and what gets replaced is written in this ticket's comments

## Comments

2026-12-28: Built.

- Tried in an app with an existing shadcn theme. Adding the theme replaces its `primary`, `sidebar`, `chart-1` and `font-sans`. Its own names, such as `background` and `primary-foreground`, stay.
- Adding only Button keeps the app's own `primary` next to Luntra's `primary-hover`, so such an app adds the theme first. The command says so, and ADR-0002 has the reason.
- shadcn asks before it replaces an existing `button.tsx`.
- In a fresh app, Button looks the same as from the package.
