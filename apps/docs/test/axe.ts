import { configureAxe } from 'vitest-axe'

// jsdom draws nothing, so axe can't judge contrast there.
export const axe = configureAxe({ rules: { 'color-contrast': { enabled: false } } })
