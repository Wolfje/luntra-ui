# Setup, striped tables and link previews

Status: confirmed by Lex on 2026-12-30

This plan covers GitHub issues [9](https://github.com/Wolfje/luntra-ui/issues/9), [10](https://github.com/Wolfje/luntra-ui/issues/10) and [11](https://github.com/Wolfje/luntra-ui/issues/11). Terms are defined in `CONTEXT.md`.

## Decisions

| Topic | Decision |
| --- | --- |
| Setup | A registry item, `@luntra-ui/setup`, added in a step on the "Install from the registry" page. It has no page of its own |
| What Setup adds | The theme, `cn`, `clsx`, `tailwind-merge`, `class-variance-authority`, both fonts, and the background and text colour of `body` |
| Without Setup | A component doesn't work. It brings the other components and helpers it uses, but not the theme or `cn` (ADR-0008) |
| Manual tab | Links to Setup and to every component it needs, in install order, and shows only the component's own files |
| Shared helpers | `use-small-screen`, `option-list` and `dates` are shown on the Manual tab of the components that import them |
| Striping | A `striped` prop on Table and DataTable, off by default |
| Stripe colour | A new role, `stripe`, between `canvas` and `hover`, in light and dark |
| Striped rows | Keep their lines, and are striped on phones too, where rows stack |
| Link previews | Title, description and address for each page, and one Luntra image for all of them |

## Filled in without asking

- Setup replaces the `@luntra-ui/theme` item.
- The package is not affected by Setup.
- Every second row of the body is striped. The header and footer are not. Hover and selection win from the stripe.
- The preview image is shown large, and is 1200 by 630 pixels.

## Build order

The three tickets don't depend on each other. The new colour in 02 reaches registry apps through Setup, so 01 goes first.
