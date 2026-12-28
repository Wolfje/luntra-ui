import type { Plugin } from 'vite'

/**
 * TanStack Start fetches the data of static server functions from the domain's root.
 * This adds the site's base path, which GitHub Pages needs.
 */
export function staticDataBase(): Plugin {
  const root = '`/__tsr/staticServerFnCache/'
  let base = '/'
  return {
    name: 'static-data-base',
    apply: 'build',
    configResolved: (config) => {
      base = config.base
    },
    transform: {
      filter: { id: /start-static-server-functions.*staticFunctionMiddleware/ },
      handler(code) {
        // The server writes the files relative to the output folder, so only the browser needs this.
        if (this.environment.name !== 'client') return
        if (!code.includes(root)) throw new Error('TanStack changed its static data path')
        return { code: code.replace(root, `\`${base}__tsr/staticServerFnCache/`), map: null }
      },
    },
  }
}
