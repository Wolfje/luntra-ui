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

interface RegistryItem {
  title?: string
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

/** An item and everything it needs, without the theme, which the Installation page covers. */
function withDependencies(name: string, seen = new Set<string>()): RegistryItem[] {
  if (name === 'theme' || seen.has(name)) return []
  seen.add(name)
  const item = readItem(name)
  const needed = item.registryDependencies?.map((url) => url.split('/').pop()?.replace('.json', ''))
  return [item, ...(needed ?? []).flatMap((other) => withDependencies(other ?? '', seen))]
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

/**
 * Fills `<Install name="button" />` with what the registry says about the item: its
 * address under the namespace, the libraries it needs, the files to copy and, last, the package's import line.
 */
export function remarkInstall() {
  return (tree: Root) => {
    visit(tree, 'mdxJsxFlowElement', (node: MdxJsxFlowElement) => {
      if (node.name !== 'Install') return
      const name = node.attributes.find(
        (a) => a.type === 'mdxJsxAttribute' && a.name === 'name',
      )?.value
      if (typeof name !== 'string') throw new Error('<Install /> needs a name')

      const items = withDependencies(name)
      const files = items.flatMap((item) => item.files ?? [])
      const { name: namespace } = JSON.parse(
        readFileSync(new URL('registry.json', libraryRoot), 'utf8'),
      )
      const dependencies = [...new Set(items.flatMap((item) => item.dependencies ?? []))].map(
        (dependency) => dependency.replace(/(?<=.)@.*/, ''),
      )
      const path = importPath(items[0]?.title ?? '')
      // Apps that use the package only need the libraries that it leaves to them.
      const libraries = dependencies.filter(
        (dependency) => packageJson.peerDependenciesMeta[dependency]?.optional,
      )
      const exported = [...(files[0]?.content ?? '').matchAll(/^export (?:function|const) (\w+)/gm)]
        .map((match) => match[1])
        .sort((a, b) => (a ?? '').localeCompare(b ?? ''))

      node.attributes.push(
        { type: 'mdxJsxAttribute', name: 'address', value: `@${namespace}/${name}` },
        { type: 'mdxJsxAttribute', name: 'dependencies', value: dependencies.join(' ') },
        { type: 'mdxJsxAttribute', name: 'libraries', value: libraries.join(' ') },
      )
      node.children = [
        ...files.map((file) =>
          code(appImports(file.content), `${folders[file.type]}/${file.path.split('/').pop()}`),
        ),
        code(`import { ${exported.join(', ')} } from '${path}'`),
      ]
    })
  }
}

/** Fills `<ThemeFile />` with the theme, for apps that copy the files by hand. */
export function remarkThemeFile() {
  return (tree: Root) => {
    visit(tree, 'mdxJsxFlowElement', (node: MdxJsxFlowElement) => {
      if (node.name !== 'ThemeFile') return
      const css = readFileSync(new URL('src/theme.css', libraryRoot), 'utf8')
      // Only the package needs this. Tailwind already finds the class names in an app's own files.
      const packageOnly = /\/\*[^*]*\*\/\n@source "\.";\n\n/
      if (!packageOnly.test(css)) throw new Error('The @source line of theme.css has changed')
      node.children = [code(css.replace(packageOnly, ''), 'src/luntra.css', 'css')]
    })
  }
}
