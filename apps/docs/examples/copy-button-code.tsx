import { CopyButton } from '@wolfje/luntra-ui'

const command = 'pnpm add @wolfje/luntra-ui'

const CopyButtonCode = () => (
  <div className="relative w-full max-w-md rounded-control border border-line bg-sunken">
    <pre className="overflow-x-auto p-4 pr-14 text-caption">
      <code>{command}</code>
    </pre>
    <CopyButton
      value={command}
      size="sm"
      aria-label="Copy command"
      className="absolute inset-y-0 right-2 my-auto"
    />
  </div>
)

export default CopyButtonCode
