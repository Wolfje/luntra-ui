# Luntra UI component library

Status: ready-for-agent (confirmed by Lex on 2026-12-28)

The library is published as an npm package and as a shadcn registry, with a docs site built from its own components. Terms are defined in `CONTEXT.md`, and the reasons for the main choices are in `docs/adr/`.

## Decisions

| Topic | Decision |
| --- | --- |
| Base | Base UI for every component it covers. ADR-0004 lists what fills the gaps |
| Component style | Separate named parts (`Card`, `CardHeader`). DataTable, Chart and OrgChart take data through props. Base UI's `render` prop replaces the design's `asChild` |
| Names | shadcn's names where they differ from the design. Names shadcn doesn't have stay as designed |
| Package | `@wolfje/luntra-ui`, in `packages/luntra-ui`, starting at 0.1.0 |
| Imports | One main path, with separate paths for Chart, DataTable, DatePicker and Markdown (ADR-0006) |
| Styling | Tailwind CSS v4 required (ADR-0003) |
| Tokens | Luntra names only. The Luntra theme replaces an app's clashing values, and the docs warn about it (ADR-0002) |
| Dark mode | A `dark` class (ADR-0005) |
| React | 19 only |
| Docs site | TanStack Start and `fumadocs-core`, with every visible part built from Luntra components (ADR-0001) |
| Tests | Vitest and `vitest-axe` in jsdom for every component, plus one test of the design's contrast pairs in light and dark |
| Code checks | Biome |
| Releases | Changesets with GitHub Actions: npm for the package, GitHub Pages for the docs and registry |

## Folders

```
apps/docs/                     TanStack Start and Fumadocs
  content/docs/                pages, written in MDX
  examples/                    one file per example
packages/luntra-ui/
  registry.json                includes every component's registry.json
  src/components/Button/
    Button.tsx
    Button.test.tsx
    registry.json
  src/lib/                     shared helpers
  src/theme.css                the tokens
docs/adr/
CONTEXT.md
pnpm-workspace.yaml
```

shadcn users receive `Button.tsx` as `components/ui/button.tsx`.

## Install options on each component page

1. **Command** (shown first): `shadcn add https://wolfje.github.io/luntra-ui/r/button.json`, with a choice of pnpm, npm, yarn or bun. It changes to `@luntra/button` once shadcn has accepted `@luntra` into its public list.
2. **Manual**: the libraries to install, then the component's source to copy.
3. **Package**: install `@wolfje/luntra-ui`, then the import line.

The site remembers the reader's choice from page to page.

## Docs pages at launch

- Home, Installation, Tokens, Style guide, Dark mode, Accessibility and Changelog
- One page per component: examples, install options, parts and props, keyboard use, accessibility notes
- Guides for forms, data tables and charts, plus example screens

## Build order

1. **First slice:** the workspace, tokens, Button, Field with Input, Dialog, Tabs and Sidebar, with tests, docs pages and all three install options working.
2. **Everything else:** see `.scratch/remaining-components/spec.md`, which replaces the earlier groups 2 to 5.

The first public release follows once everything in that plan is built.

A component is done when it matches the design in light and dark, on desktop and mobile, its tests pass, it installs in all three ways, and its docs page is finished.

## Defaults not discussed

Lex has not been asked about these. Each is easy to change before the first slice.

- TypeScript in strict mode, and ES modules only.
- `class-variance-authority` for variants and `tailwind-merge` for combining classes, as shadcn does.
- Lucide for icons, as in the design.
- Apps load the Instrument Sans and JetBrains Mono fonts themselves, and the docs explain how. The package doesn't include them.
- The docs site is built as static pages, with search running in the browser, because GitHub Pages can't run a server.
- GitHub Actions runs the checks and tests on every pull request.
- Toast keeps its name and uses Base UI's Toast.

## To prove in the first slice

- TanStack Start and Fumadocs build to static pages that work under `/luntra-ui/` on GitHub Pages.
- The same component source works in the package and after a shadcn install, including its imports of shared helpers.
- `vitest-axe` needs a small type file for the current Vitest. It already runs correctly.

## Needed from Lex before the first release

- The npm username or organisation `wolfje`, and npm access for GitHub Actions.
- GitHub Pages turned on for the repository.
