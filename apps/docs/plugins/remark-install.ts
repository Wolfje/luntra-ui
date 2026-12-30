import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import type { Code, Root } from 'mdast'
import type { MdxJsxFlowElement } from 'mdast-util-mdx-jsx'
import { visit } from 'unist-util-visit'

const libraryRoot = new URL('../../../packages/luntra-ui/', import.meta.url)
export const registryFolder = fileURLToPath(new URL('dist-registry/', libraryRoot))

const packageJson = JSON.parse(readFileSync(new URL('package.json', libraryRoot), 'utf8'))

/** Where the package exports a component from. Heavy ones have a path of their own. */
function importPath(component: string) {
  const path = Object.keys(packageJson.exports).find((name) => {
    const entry = new URL(`src/${name.slice(2)}.ts`, libraryRoot)
    return existsSync(entry) && readFileSync(entry, 'utf8').includes(`/${component}.js'`)
  })
  return path ? `luntra-ui/${path.slice(2)}` : 'luntra-ui'
}

export interface RegistryItem {
  name: string
  type: string
  title: string
  dependencies?: string[]
  registryDependencies?: string[]
  files?: { path: string; type: string; content: string }[]
}

function readItem(name: string): RegistryItem {
  const path = `${registryFolder}${name}.json`
  if (!existsSync(path)) {
    throw new Error(`The registry has no ${name}. Build the library first with "pnpm build".`)
  }
  return JSON.parse(readFileSync(path, 'utf8'))
}

/** An item and everything it needs besides Setup, in the order to install them. The item is last. */
function withDependencies(name: string, seen = new Set<string>()): RegistryItem[] {
  if (seen.has(name)) return []
  seen.add(name)
  const item = readItem(name)
  const needed = item.registryDependencies?.map((url) => url.split('/').pop()?.replace('.json', ''))
  return [...(needed ?? []).flatMap((other) => withDependencies(other ?? '', seen)), item]
}

const isHelper = ({ type }: RegistryItem) => type === 'registry:lib'

/** The helpers that an item imports, and the ones that those import. */
function helpersOf(item: RegistryItem): RegistryItem[] {
  const names = item.registryDependencies?.map((url) => url.split('/').pop()?.replace('.json', ''))
  const helpers = (names ?? []).map((name) => readItem(name ?? '')).filter(isHelper)
  return helpers.flatMap((helper) => [...helpersOf(helper), helper])
}

const librariesOf = (items: RegistryItem[]) => [
  ...new Set(
    items.flatMap(({ dependencies = [] }) =>
      dependencies.map((dependency) => dependency.replace(/(?<=.)@.*/, '')),
    ),
  ),
]

/** What someone who copies a component by hand has to do, after Setup. */
export function manualSteps(name: string) {
  const all = withDependencies(name)
  const item = readItem(name)
  const components = all.filter((other) => other.name !== name && !isHelper(other))
  const own = [item, ...new Map(helpersOf(item).map((helper) => [helper.name, helper])).values()]
  const brought = librariesOf(components)
  return {
    components: components.map(({ name, title }) => ({ name, title })),
    libraries: librariesOf(own).filter((library) => !brought.includes(library)),
    files: own.flatMap(({ files = [] }) => files),
  }
}

const folders: Record<string, string> = { 'registry:ui': 'components/ui', 'registry:lib': 'lib' }

/** Turns the registry's own import paths into the ones shadcn projects use. */
const appImports = (source: string) =>
  source
    .replaceAll('@/registry/luntra/ui/', '@/components/ui/')
    .replaceAll('@/registry/luntra/', '@/')

const code = (value: string, title?: string, lang = 'tsx'): Code => ({
  type: 'code',
  lang,
  meta: title && `title="${title}"`,
  value: value.trimEnd(),
})

/** A file of the registry, with the path to save it to. */
const copied = ({ path, type, content }: { path: string; type: string; content: string }) =>
  code(appImports(content), `${folders[type]}/${path.split('/').pop()}`)

/**
 * Fills `<Install name="button" />` with what the registry says about the item: its address
 * under the namespace, the components and libraries it needs, the files to copy and, last, the
 * package's import line.
 */
export function remarkInstall() {
  return (tree: Root) => {
    visit(tree, 'mdxJsxFlowElement', (node: MdxJsxFlowElement) => {
      if (node.name !== 'Install') return
      const name = node.attributes.find(
        (a) => a.type === 'mdxJsxAttribute' && a.name === 'name',
      )?.value
      if (typeof name !== 'string') throw new Error('<Install /> needs a name')

      const { components, libraries: dependencies, files } = manualSteps(name)
      const { name: namespace } = JSON.parse(
        readFileSync(new URL('registry.json', libraryRoot), 'utf8'),
      )
      const path = importPath(readItem(name).title)
      // Apps that use the package only need the libraries that it leaves to them.
      const libraries = librariesOf(withDependencies(name)).filter(
        (dependency) => packageJson.peerDependenciesMeta[dependency]?.optional,
      )
      const exported = [...(files[0]?.content ?? '').matchAll(/^export (?:function|const) (\w+)/gm)]
        .map((match) => match[1])
        .sort((a, b) => (a ?? '').localeCompare(b ?? ''))

      node.attributes.push(
        { type: 'mdxJsxAttribute', name: 'address', value: `@${namespace}/${name}` },
        { type: 'mdxJsxAttribute', name: 'components', value: JSON.stringify(components) },
        { type: 'mdxJsxAttribute', name: 'dependencies', value: dependencies.join(' ') },
        { type: 'mdxJsxAttribute', name: 'libraries', value: libraries.join(' ') },
      )
      node.children = [
        ...files.map(copied),
        code(`import { ${exported.join(', ')} } from '${path}'`),
      ]
    })
  }
}

/** Setup's theme, for apps that copy the files by hand. */
function themeFile() {
  const css = readFileSync(new URL('src/theme.css', libraryRoot), 'utf8')
  // Only the package needs this. Tailwind already finds the class names in an app's own files.
  const packageOnly = /\/\*[^*]*\*\/\n@source "\.";\n\n/
  if (!packageOnly.test(css)) throw new Error('The @source line of theme.css has changed')
  return code(css.replace(packageOnly, ''), 'src/luntra.css', 'css')
}

/** Fills `<SetupLibraries />`, `<SetupTheme />` and `<SetupFiles />` with what Setup adds to an app. */
export function remarkSetup() {
  return (tree: Root) => {
    visit(tree, 'mdxJsxFlowElement', (node: MdxJsxFlowElement) => {
      if (node.name === 'SetupTheme') node.children = [themeFile()]
      if (node.name === 'SetupFiles') node.children = readItem('setup').files?.map(copied) ?? []
      if (node.name === 'SetupLibraries') {
        const value = librariesOf([readItem('setup')]).join(' ')
        node.attributes.push({ type: 'mdxJsxAttribute', name: 'libraries', value })
      }
    })
  }
}
