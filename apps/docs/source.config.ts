import { defineConfig } from 'fumadocs-mdx/config'
import { remarkExample } from './plugins/remark-example'

export default defineConfig({
  mdxOptions: {
    remarkPlugins: (plugins) => [remarkExample, ...plugins],
    rehypeCodeOptions: {
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
    },
  },
})
