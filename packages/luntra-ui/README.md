# Luntra UI

Accessible React components for Tailwind CSS v4, built on [Base UI](https://base-ui.com). It needs React 19 and Tailwind CSS v4.

```bash
pnpm add @wolfje/luntra-ui
```

Import the theme after Tailwind in your app's CSS file:

```css
@import "tailwindcss";
@import "@wolfje/luntra-ui/theme.css";
```

Luntra is light by default. Add the `dark` class to `<html>`, or to any part of the page, to make it dark. Use `bg-canvas text-ink` on `<body>` for the page itself.

```tsx
import { Button } from '@wolfje/luntra-ui'

export function SaveButton() {
  return <Button>Save</Button>
}
```

For a link that looks like a button, style the link itself, so screen readers still announce a link:

```tsx
import { buttonVariants } from '@wolfje/luntra-ui'

export function DocsLink() {
  return (
    <a href="/docs" className={buttonVariants({ variant: 'secondary' })}>
      Docs
    </a>
  )
}
```
