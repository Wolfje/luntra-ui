import { vi } from 'vitest'

/** Sets the size of the screen, which jsdom doesn't have. */
export const screenIs = (size: 'small' | 'large') => {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: size === 'small' && query === '(width < 48rem)',
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }))
}
