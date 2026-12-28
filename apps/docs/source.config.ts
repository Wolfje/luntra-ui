import { defineConfig } from 'fumadocs-mdx/config'
import { remarkDataAttributes } from './plugins/remark-data-attributes'
import { remarkExample } from './plugins/remark-example'
import { remarkInstall, remarkThemeFile } from './plugins/remark-install'
import { remarkSearchText } from './plugins/remark-search-text'

export default defineConfig({
  mdxOptions: {
    remarkPlugins: (plugins) => [
      remarkExample,
      remarkInstall,
      remarkThemeFile,
      remarkDataAttributes,
      remarkSearchText,
      ...plugins,
    ],
    rehypeCodeOptions: {
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
    },
  },
})
