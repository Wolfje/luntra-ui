import { defineConfig } from 'fumadocs-mdx/config'
import { remarkExample } from './plugins/remark-example'
import { remarkInstall } from './plugins/remark-install'

export default defineConfig({
  mdxOptions: {
    remarkPlugins: (plugins) => [remarkExample, remarkInstall, ...plugins],
    rehypeCodeOptions: {
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
    },
  },
})
