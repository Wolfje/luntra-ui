import { Tabs, TabsContent, TabsList, TabsTrigger } from '@wolfje/luntra-ui'
import { usePreference } from '@/lib/usePreference'
import { CodeBlock } from './CodeBlock'

const managers = ['pnpm', 'npm', 'yarn', 'bun'] as const
const run = { pnpm: 'pnpm dlx', npm: 'npx', yarn: 'yarn dlx', bun: 'bunx --bun' }
const add = { pnpm: 'pnpm add', npm: 'npm install', yarn: 'yarn add', bun: 'bun add' }

interface CommandProps {
  /** `run` starts a tool once, and `add` installs packages. */
  action: 'run' | 'add'
  children: string
}

/** A terminal command in the reader's package manager, which the site remembers. */
export const Command = ({ action, children }: CommandProps) => {
  const [manager, setManager] = usePreference('package-manager', managers, 'pnpm')
  return (
    <Tabs value={manager} onValueChange={setManager} className="mt-4">
      <TabsList aria-label="Package manager">
        {managers.map((name) => (
          <TabsTrigger key={name} value={name}>
            {name}
          </TabsTrigger>
        ))}
      </TabsList>
      {managers.map((name) => (
        <TabsContent key={name} value={name} className="pt-0">
          <CodeBlock>{`${{ run, add }[action][name]} ${children}`}</CodeBlock>
        </TabsContent>
      ))}
    </Tabs>
  )
}
