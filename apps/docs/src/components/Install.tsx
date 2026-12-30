import { Link, Tabs, TabsContent, TabsList, TabsTrigger } from 'luntra-ui'
import { Children, type ReactNode } from 'react'
import { usePreference } from '@/lib/usePreference'
import { Command } from './Command'

const options = ['command', 'manual', 'package'] as const

const page = (path: string) => `${import.meta.env.BASE_URL}docs/${path}`

interface InstallProps {
  /** The component's name in the registry. The MDX build fills in the rest from there. */
  name: string
  address?: string
  /** The other components it needs, as JSON, in the order to install them. */
  components?: string
  /** The libraries that Setup and those components don't bring. */
  dependencies?: string
  /** The libraries that the package leaves to the app. */
  libraries?: string
  children?: ReactNode
}

/** The three install options of a component. */
export const Install = ({
  address = '',
  components = '[]',
  dependencies = '',
  libraries = '',
  children,
}: InstallProps) => {
  const [option, setOption] = usePreference('install-option', options, 'command')
  const code = Children.toArray(children)
  const files = code.slice(0, -1)
  const importLine = code.at(-1)
  const needed: { name: string; title: string }[] = JSON.parse(components)

  return (
    <Tabs value={option} onValueChange={setOption} className="mt-4">
      <TabsList aria-label="Install option">
        <TabsTrigger value="command">Command</TabsTrigger>
        <TabsTrigger value="manual">Manual</TabsTrigger>
        <TabsTrigger value="package">Package</TabsTrigger>
      </TabsList>
      <TabsContent value="command">
        <p>
          Do <Link href={page('installation/registry')}>Setup</Link> once, before your first
          component. Then copy this one into your project with the shadcn command.
        </p>
        <Command action="run">{`shadcn@latest add ${address}`}</Command>
      </TabsContent>
      <TabsContent value="manual">
        <p>Install these first, if you don't have them yet.</p>
        <ol className="mt-3 list-decimal pl-5 max-md:columns-2 md:columns-3">
          <li>
            <Link href={page('installation/registry#copy-the-files-by-hand')}>Setup</Link>
          </li>
          {needed.map(({ name, title }) => (
            <li key={name}>
              <Link href={page(`components/${name}`)}>{title}</Link>
            </li>
          ))}
        </ol>
        {dependencies && (
          <>
            <p className="mt-6">Add the libraries it uses.</p>
            <Command action="add">{dependencies}</Command>
          </>
        )}
        <p className="mt-6">
          Then copy {files.length === 1 ? 'this file' : 'these files'} into your project.
        </p>
        {files}
      </TabsContent>
      <TabsContent value="package">
        <p>
          {libraries
            ? 'Install the package, and what this component needs besides it.'
            : 'Install the package once. It has every component.'}{' '}
          For your first component, <Link href={page('installation/package')}>set up your app</Link>{' '}
          too.
        </p>
        <Command action="add">{`luntra-ui ${libraries}`.trim()}</Command>
        <p className="mt-6">Then import what you need.</p>
        {importLine}
      </TabsContent>
    </Tabs>
  )
}
