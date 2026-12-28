# 68: Publish to npm and GitHub Pages

**What to build:** Anyone can install Luntra UI and read its docs.

**Blocked by:** 66 (Remaining docs pages), 67 (Check the whole library before the release)

**Status:** resolved

- [x] Lex has an npm account (the package is `luntra-ui`, without a scope), and has turned on GitHub Pages
- [x] Changesets and GitHub Actions publish the package, the docs and the registry
- [x] The commands on the Installation page work from the public addresses

## Comments

2026-12-28: Lex checked it and closed it. `luntra-ui` 0.1.0 was published by hand, and the docs and registry publish from `main`. Installing from npm and from the public registry was tried in a fresh app.

Later versions go through `release.yml`. Its publish step first runs with the next version, so look at that run.
