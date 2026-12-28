import { source } from './source'

export interface ComponentPage {
  title: string
  url: string
  description: string
}

export interface ComponentGroup {
  title: string
  components: ComponentPage[]
}

/** What each component is for, by the name of its page. */
const groups: Record<string, string[]> = {
  Actions: [
    'button',
    'button-group',
    'copy-button',
    'link',
    'segmented-control',
    'toggle',
    'toggle-group',
    'toolbar',
  ],
  Forms: [
    'field',
    'form',
    'label',
    'input',
    'textarea',
    'number-field',
    'password-field',
    'otp-field',
    'input-group',
    'native-select',
    'select',
    'combobox',
    'autocomplete',
    'listbox',
    'checkbox',
    'radio-group',
    'switch',
    'slider',
    'calendar',
    'date-picker',
    'markdown-editor',
  ],
  'Data display': [
    'table',
    'data-table',
    'item',
    'card',
    'avatar',
    'badge',
    'accordion',
    'collapsible',
    'markdown',
    'org-chart',
    'diff',
    'scroll-area',
    'separator',
    'kbd',
  ],
  Charts: ['chart', 'stat-tile'],
  Feedback: ['alert', 'toast', 'empty', 'progress', 'meter', 'skeleton', 'spinner'],
  Overlays: [
    'dialog',
    'alert-dialog',
    'sheet',
    'popover',
    'dropdown-menu',
    'context-menu',
    'tooltip',
    'hover-card',
  ],
  Navigation: ['sidebar', 'navigation-menu', 'menubar', 'tabs', 'breadcrumb', 'pagination'],
}

/** Every component by group. The build stops when a component has no group, or a group an unknown one. */
export const getComponentGroups = (): ComponentGroup[] => {
  const named = new Set(Object.values(groups).flat())
  const left = source
    .getPages()
    .filter(({ slugs }) => slugs[0] === 'components' && slugs[1] && !named.has(slugs[1]))
  if (left.length > 0) {
    throw new Error(`Add to a group in components.ts: ${left.map(({ url }) => url).join(', ')}`)
  }
  return Object.entries(groups).map(([title, names]) => ({
    title,
    components: names.map((name) => {
      const page = source.getPage(['components', name])
      if (!page) throw new Error(`${title} has ${name}, which has no page`)
      return { title: page.data.title, url: page.url, description: page.data.description ?? '' }
    }),
  }))
}
