# 67: Check the whole library before the release

**What to build:** Every component has been checked once as a set.

**Blocked by:** Every ticket from 02 to 65

**Status:** resolved

- [x] Each component installs in all three ways in a fresh app
- [x] The keyboard and the accessibility checks work on every docs page, in light and dark, on desktop and mobile
- [x] The docs site uses Luntra components wherever one exists

## Comments

2026-12-28: Every one of the 65 components was installed with the command, by hand and from the packed package, and type-checked. The whole site (80 pages) was checked with axe in Chrome, in light and dark, at desktop and phone width. The Tab key went through every page in light, at both widths. Each component has its own keyboard tests. Fixed on the way: Chart showed no focus ring, OTPField was copied as `otpfield.tsx`, and a disabled Slider didn't say so. Not tried on a real phone or with a screen reader.
