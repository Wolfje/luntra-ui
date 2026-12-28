# 26: ToggleGroup

**What to build:** People choose from toggles that belong together. The look comes from the [Luntra UI design](https://claude.ai/code/artifact/3ec1dd71-20f3-488d-8482-7b668cd6ba9a). Its token file (`luntra.css`) and source are in the project's shared files, under `luntra-ui/`.

**Blocked by:** 25 (Toggle)

**Status:** resolved

- [x] It matches the design in light and dark, on desktop and mobile
- [x] Its tests pass, including a `vitest-axe` check of each main state
- [x] It works from the package and after the shadcn command
- [x] It allows one or several, joined or with space between, horizontal or vertical
- [x] The group is one Tab stop, and arrow keys move inside it
- [x] Its docs page has examples, the three install options, parts and props, data attributes, keyboard use and accessibility notes

## Comments

2026-12-28: Built. Toggles with an outline are joined by default. `joined` changes that.
