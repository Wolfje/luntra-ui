import { globSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { fumadocsMdx } from 'fumadocs-mdx/vite'
import { defineConfig } from 'vite'
import { registryFiles } from './plugins/registry-files'
import { staticDataBase } from './plugins/static-data-base'

// Every page is built, even one that nothing links to. A folder in brackets is not part of the address.
const docsPages = globSync('**/*.mdx', { cwd: 'content/docs' }).map((file) => ({
  path: `/docs/${file
    .replaceAll('\\', '/')
    .replace(/\([^)]*\)\//g, '')
    .replace(/(\/index)?\.mdx$/, '')}`,
}))

export default defineConfig({
  // GitHub Pages serves the site under the repository's name.
  base: '/luntra-ui/',
  resolve: {
    tsconfigPaths: true,
    alias: { '@examples': fileURLToPath(new URL('./examples', import.meta.url)) },
  },
  plugins: [
    fumadocsMdx(),
    tailwindcss(),
    tanstackStart({
      prerender: { enabled: true, crawlLinks: true, failOnError: true },
      // GitHub Pages shows 404.html for any address it doesn't have.
      pages: [
        { path: '/404', prerender: { outputPath: '/404.html' } },
        { path: '/search.json' },
        ...['dashboard', 'projects', 'settings'].map((name) => ({ path: `/examples/${name}` })),
        ...docsPages,
      ],
    }),
    staticDataBase(),
    registryFiles(),
    react(),
  ],
})
