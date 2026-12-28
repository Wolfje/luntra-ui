import { copyFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

const fromHere = (relative: string) => fileURLToPath(new URL(relative, import.meta.url))

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'copy-theme',
      apply: 'build',
      // The app's own Tailwind reads the theme, so it ships untouched.
      writeBundle: () => copyFileSync(fromHere('src/theme.css'), fromHere('dist/theme.css')),
    },
  ],
  build: {
    lib: { entry: fromHere('src/index.ts'), formats: ['es'] },
    minify: false,
    rolldownOptions: {
      external: (id) => !id.startsWith('.') && !id.startsWith('/') && !/^[A-Z]:/i.test(id),
      output: { preserveModules: true, preserveModulesRoot: 'src', entryFileNames: '[name].js' },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./test/setup.ts'],
  },
})
