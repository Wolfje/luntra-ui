/** WCAG 2 contrast ratio between two hex colours. */
export const contrast = (a: string, b: string) => {
  const luminance = (hex: string) => {
    if (!/^#[\da-f]{6}$/i.test(hex)) throw new Error(`Expected a six-digit hex colour, got ${hex}`)
    const [r, g, b] = [1, 3, 5].map((i) => {
      const channel = Number.parseInt(hex.slice(i, i + 2), 16) / 255
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    }) as [number, number, number]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const [x, y] = [luminance(a), luminance(b)]
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

// Text needs 4.5:1, and borders, controls and chart colours need 3:1.
const text = [
  ['ink', 'canvas'],
  ['ink', 'surface'],
  ['ink', 'overlay'],
  ['ink', 'sidebar'],
  ['ink', 'primary-subtle'],
  ['ink', 'success-subtle'],
  ['ink', 'warning-subtle'],
  ['ink', 'danger-subtle'],
  ['ink-muted', 'canvas'],
  ['ink-muted', 'surface'],
  ['ink-muted', 'sunken'],
  ['ink-muted', 'overlay'],
  ['ink-inverse', 'ink'],
  ['on-brand', 'brand'],
  ['on-primary', 'primary'],
  ['on-primary', 'primary-hover'],
  ['on-primary', 'danger-fill'],
  ['on-primary', 'danger-fill-hover'],
  ['ink', 'sunken'],
  ['ink', 'stripe'],
  ['ink-muted', 'stripe'],
  ['primary-ink', 'stripe'],
  ['ink', 'hover'],
  ['ink-muted', 'hover'],
  ['primary-ink', 'canvas'],
  ['primary-ink', 'overlay'],
  ['primary-ink', 'primary-subtle'],
  ['success', 'canvas'],
  ['success', 'surface'],
  ['success', 'success-subtle'],
  ['warning', 'warning-subtle'],
  ['danger', 'danger-subtle'],
  ['danger', 'surface'],
  ['danger', 'overlay'],
  ['sidebar-ink', 'sidebar'],
  ['sidebar-ink', 'sidebar-hover'],
  ['sidebar-on-active', 'sidebar-active'],
]
const graphics = [
  ['line-strong', 'canvas'],
  ['line-strong', 'surface'],
  ['line-strong', 'sunken'],
  ['primary-edge', 'surface'],
  ['primary-edge', 'sidebar'],
  ['primary-edge', 'sunken'],
  ['success', 'sunken'],
  ['warning', 'sunken'],
  ['danger', 'sunken'],
  ['success', 'overlay'],
  ['warning', 'overlay'],
  ['focus', 'canvas'],
  ['focus', 'overlay'],
  ['focus', 'sidebar'],
  ['chart-1', 'surface'],
  ['chart-2', 'surface'],
  ['chart-3', 'surface'],
  ['chart-4', 'surface'],
  ['chart-5', 'surface'],
]
/** The colour pairs of the design. The docs show them, and a test checks them in light and dark. */
export const pairs = [
  ...text.map(([front = '', back = '']) => ({ front, back, minimum: 4.5 })),
  ...graphics.map(([front = '', back = '']) => ({ front, back, minimum: 3 })),
]
