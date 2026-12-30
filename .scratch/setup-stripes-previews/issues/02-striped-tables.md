# 02: Striped tables

**What to build:** A developer sets `striped` on Table or DataTable, and every second row gets a light background. GitHub issue 9.

**Blocked by:** None

**Status:** resolved

- [x] `striped` works on Table and DataTable, and is off by default
- [x] The theme has a `stripe` role in light and dark, between `canvas` and `hover`, and the Tokens page shows it
- [x] Text on a stripe, muted text included, has enough contrast in light and dark
- [x] Hovering over a striped row and selecting it both stay visible
- [x] The lines between rows stay
- [x] Stacked rows on phones are striped too
- [x] In a DataTable, stripes follow the rows on screen after sorting, filtering and changing page
- [x] Both component pages have an example and list the prop, and there is a changeset

## Comments

2026-12-30: Built. The stripe is `#f7f8fb` in light and `#141c2b` in dark. The dark one is also lighter than `surface`, so that stripes show in a table inside a Card.
