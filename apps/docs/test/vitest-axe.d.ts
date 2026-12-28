import type { AxeMatchers } from 'vitest-axe/matchers'

// vitest-axe 0.1 only declares its matcher for Vitest versions before 1.0.
declare module 'vitest' {
  interface Matchers extends AxeMatchers {}
}
