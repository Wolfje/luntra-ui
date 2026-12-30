// Builds the shadcn registry from the same files as the package. Each component's
// registry.json says what the item is, and its dependencies come from its imports.
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const packageRoot = fileURLToPath(new URL('..', import.meta.url))
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'))
const { dependencies, peerDependencies, peerDependenciesMeta } = readJson(
  join(packageRoot, 'package.json'),
)
// The libraries behind the heavy components are optional for the package, but not for a copy.
const versions = {
  ...dependencies,
  ...Object.fromEntries(
    Object.entries(peerDependencies).filter(([name]) => peerDependenciesMeta[name]?.optional),
  ),
}

/** The libraries that Setup brings, so that components don't list them again. */
const setupLibraries = new Set(['class-variance-authority', 'clsx', 'tailwind-merge'])

const withVersion = (name) => (versions[name] ? `${name}@${versions[name]}` : name)

/** `DropdownMenu` becomes `dropdown-menu`, the file name shadcn users expect. */
const kebab = (name) =>
  name
    .replace(/([a-z\d])([A-Z])/g, '$1-$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .toLowerCase()

/** Reads the custom properties declared directly in one block of theme.css. */
function declarations(css, selector) {
  const start = css.indexOf(`\n${selector} {`)
  if (start < 0) throw new Error(`theme.css has no ${selector} block`)
  const block = css.slice(start, css.indexOf('\n}', start))
  return Object.fromEntries(
    [...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value]),
  )
}

/** What Setup adds to the CSS of an app: the fonts, the tokens and the colours of the page. */
function themeFields() {
  const css = readFileSync(join(packageRoot, 'src/theme.css'), 'utf8')
  return {
    cssVars: {
      theme: { ...declarations(css, '@theme'), ...declarations(css, '@theme inline') },
      light: declarations(css, ':root'),
      dark: declarations(css, '.dark'),
    },
    css: {
      '@import "@fontsource-variable/instrument-sans"': {},
      '@import "@fontsource-variable/jetbrains-mono"': {},
      ':root': { 'color-scheme': 'light' },
      '.dark': { 'color-scheme': 'dark' },
      '@keyframes indeterminate': {
        from: { 'inset-inline-start': '-40%' },
        to: { 'inset-inline-start': '100%' },
      },
      '@layer base': { body: { '@apply bg-canvas text-ink': {} } },
    },
  }
}

/** Every item in registry.json and the files it includes, with absolute file paths. */
function readItems(path) {
  const { include = [], items = [] } = readJson(path)
  const folder = dirname(path)
  return [
    ...items.map((item) => ({
      ...item,
      files: item.files?.map((file) => ({ ...file, path: resolve(folder, file.path) })),
    })),
    ...include.flatMap((included) => readItems(resolve(folder, included))),
  ]
}

/**
 * @param {{ outDir: string, baseUrl: string }} options
 */
export function buildRegistry({ outDir, baseUrl }) {
  const root = readJson(join(packageRoot, 'registry.json'))
  const items = readItems(join(packageRoot, 'registry.json'))
  const address = (name) => `${baseUrl}/${name}.json`

  // Where each source file ends up, so that imports between them can be rewritten.
  const destinations = new Map()
  for (const { name: item, files = [] } of items) {
    for (const { path, type } of files) {
      const folder = type.replace('registry:', '')
      const name = kebab(basename(path))
      destinations.set(path.replace(/\.tsx?$/, ''), {
        item,
        path: `registry/luntra/${folder}/${name}`,
        alias: `@/registry/luntra/${folder}/${name.replace(/\.tsx?$/, '')}`,
      })
    }
  }

  const staging = mkdtempSync(join(tmpdir(), 'luntra-registry-'))
  try {
    const built = items.map((item) => {
      const isSetup = item.name === 'setup'
      const dependencies = new Set(item.dependencies?.map(withVersion))
      const registryDependencies = new Set()
      const files = item.files.map(({ path, type }) => {
        const source = readFileSync(path, 'utf8').replace(
          /(\bfrom |^import )'([^']+)'/gm,
          (_, keyword, specifier) => {
            if (!specifier.startsWith('.')) {
              const name = specifier.split('/', specifier.startsWith('@') ? 2 : 1).join('/')
              if (!versions[name] && name !== 'react')
                throw new Error(`${path} imports ${name}, which is not a dependency`)
              if (versions[name] && (isSetup || !setupLibraries.has(name)))
                dependencies.add(withVersion(name))
              return `${keyword}'${specifier}'`
            }
            const target = destinations.get(resolve(dirname(path), specifier).replace(/\.js$/, ''))
            if (!target) throw new Error(`${path} imports ${specifier}, which no registry item has`)
            // People add Setup themselves, once. See ADR-0008.
            if (target.item !== item.name && target.item !== 'setup')
              registryDependencies.add(address(target.item))
            return `${keyword}'${target.alias}'`
          },
        )
        const destination = destinations.get(path.replace(/\.tsx?$/, '')).path
        mkdirSync(join(staging, dirname(destination)), { recursive: true })
        writeFileSync(join(staging, destination), source)
        return { path: destination, type }
      })
      return {
        ...item,
        ...(isSetup && themeFields()),
        ...(item.type === 'registry:ui' && {
          docs: `Luntra components need Setup, which you add once. Not done yet? Run: shadcn add ${address('setup')}`,
        }),
        dependencies: [...dependencies],
        registryDependencies: [...registryDependencies],
        files,
      }
    })

    const { include, ...rest } = root
    writeFileSync(join(staging, 'registry.json'), JSON.stringify({ ...rest, items: built }))
    const shadcn = createRequire(import.meta.url).resolve('shadcn')
    // An item that no longer exists would stay behind.
    rmSync(outDir, { recursive: true, force: true })
    execFileSync(process.execPath, [shadcn, 'build', '--output', resolve(outDir)], {
      cwd: staging,
      stdio: ['ignore', 'ignore', 'inherit'],
    })
  } finally {
    rmSync(staging, { recursive: true, force: true })
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const baseUrl = process.env.LUNTRA_REGISTRY_URL ?? 'https://wolfje.github.io/luntra-ui/r'
  buildRegistry({ outDir: join(packageRoot, 'dist-registry'), baseUrl })
  console.log(`Built the registry in dist-registry for ${baseUrl}`)
}
