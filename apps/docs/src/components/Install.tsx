import { Link, Tabs, TabsContent, TabsList, TabsTrigger } from 'luntra-ui'
import { Children, type ReactNode } from 'react'
import { usePreference } from '@/lib/usePreference'
import { Command } from './Command'

const options = ['command', 'manual', 'package'] as const

/** The page that sets an app up for each option. */
const setup = {
  command: 'installation/registry',
  manual: 'installation/registry#copy-the-files-by-hand',
  package: 'installation/package',
}

interface InstallProps {
  /** The component's name in the registry. The MDX build fills in the rest from there. */
  name: string
  address?: string
  dependencies?: string
  libraries?: string
  children?: ReactNode
}

/** The three install options of a component. */
export const Install = ({
  address = '',
  dependencies = '',
  libraries = '',
  children,
}: InstallProps) => {
  const [option, setOption] = usePreference('install-option', options, 'command')
  const code = Children.toArray(children)
  const files = code.slice(0, -1)
  const importLine = code.at(-1)

  return (
    <>
      <p className="mt-4">
        For your first component,{' '}
        <Link href={`${import.meta.env.BASE_URL}docs/${setup[option]}`}>set up your app</Link>{' '}
        before you add it.
      </p>
      <Tabs value={option} onValueChange={setOption} className="mt-4">
        <TabsList aria-label="Install option">
          <TabsTrigger value="command">Command</TabsTrigger>
          <TabsTrigger value="manual">Manual</TabsTrigger>
          <TabsTrigger value="package">Package</TabsTrigger>
        </TabsList>
        <TabsContent value="command">
          <p>Copy the component into your project with the shadcn command.</p>
          <Command action="run">{`shadcn@latest add ${address}`}</Command>
        </TabsContent>
        <TabsContent value="manual">
          <p>Install the libraries it uses.</p>
          <Command action="add">{dependencies}</Command>
          <p className="mt-6">
            Then copy {files.length === 1 ? 'this file' : 'these files'} into your project.
          </p>
          {files}
        </TabsContent>
        <TabsContent value="package">
          <p>
            {libraries
              ? 'Install the package, and what this component needs besides it.'
              : 'Install the package once. It has every component.'}
          </p>
          <Command action="add">{`luntra-ui ${libraries}`.trim()}</Command>
          <p className="mt-6">Then import what you need.</p>
          {importLine}
        </TabsContent>
      </Tabs>
    </>
  )
}
