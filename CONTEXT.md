# Luntra UI

A React component library that people can install as a package or copy into their own project.

## Language

**Part**:
A separately named piece of a component that people compose themselves, such as `CardHeader` within `Card`.
_Avoid_: Subcomponent, slot, dotted part

**Role**:
A colour name that says what the colour is for, such as `canvas` or `ink`, and that has one value in light mode and one in dark.
_Avoid_: Semantic colour, shadcn's names (`background`, `foreground`)

**Scale**:
A fixed run of numbered colours, such as Luntra blue 50 to 950, that roles take their values from. Components never use a scale directly.
_Avoid_: Palette, ramp

**First slice**:
The smallest set of components that proves the whole route from code to install: Button, Field, Dialog, Tabs and Sidebar, along with the tokens.
_Avoid_: MVP, phase one

**Registry**:
The published list of Luntra components that the shadcn command reads to copy a component's code into someone's project.
_Avoid_: Catalogue, package registry (say "npm" for that)

**Install option**:
One of the three ways to get a component, shown on its docs page: Command (the shadcn command, shown first), Manual (copy the code by hand) and Package (install from npm).
_Avoid_: Install method, install mode

**Setup**:
The registry item that prepares an app for Luntra components: the theme, the fonts, the page colours, and the helper for class names with its libraries. People add it once, before their first component.
_Avoid_: Init, base, setup script

**Example**:
A small working use of a component that a docs page both runs and shows as code.
_Avoid_: Demo, story, snippet

**Preview component**:
A component that people can use but whose props may still change, because the Base UI component under it isn't settled yet.
_Avoid_: Beta, experimental, "preview" alone (that is the tab that shows an example running)
