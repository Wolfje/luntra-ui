# 12: Installation, Tokens and Dark mode pages

**What to build:** Someone new to Luntra sets it up in their app from the docs alone, using any of the three install options.

**Blocked by:** 06 (The three install options)

**Status:** resolved

- [x] Installation covers each install option from an empty Tailwind v4 app to a working Button, including how to load the two fonts
- [x] It says that React 19 and Tailwind v4 are required
- [x] It warns that adding the theme replaces an app's own `primary`, `sidebar` and chart colours, and that adding Button can replace an existing `button.tsx`
- [x] Tokens shows every role and scale in light and dark, taken from the real theme so it can't go out of date
- [x] Dark mode explains the `dark` class and gives a script for following the system setting
- [x] The Installation steps are followed word for word in a fresh app, and they work

## Comments

2026-12-28: Built.

- The steps were followed in three fresh Vite apps, one for each option, and Button looked the same in all three.
- The registry was served locally for this, because the site isn't published yet.
