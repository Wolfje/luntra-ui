import { readdirSync, readFileSync } from 'node:fs'
import type { Plugin } from 'vite'
import { registryFolder } from './remark-install'

/** Publishes the registry with the site, under `/r/`, where the shadcn command reads it. */
export function registryFiles(): Plugin {
  return {
    name: 'registry-files',
    apply: 'build',
    generateBundle() {
      if (this.environment.name !== 'client') return
      for (const file of readdirSync(registryFolder)) {
        this.emitFile({
          type: 'asset',
          fileName: `r/${file}`,
          source: readFileSync(`${registryFolder}${file}`),
        })
      }
    },
  }
}
