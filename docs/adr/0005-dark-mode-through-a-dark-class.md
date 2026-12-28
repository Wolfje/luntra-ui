# Dark mode is switched with a `dark` class

Luntra goes dark when an ancestor has the `dark` class, for both the npm package and shadcn installs. The design used `data-theme` and followed the system setting by itself. We dropped that because a shadcn app shows light mode by having no class at all, so on a computer set to dark, Luntra components would go dark inside a light app.

## Consequences

- The theme file from the design has to be changed before it is used.
- Following the system setting needs a small script, which the docs provide.
