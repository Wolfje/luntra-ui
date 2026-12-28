import { CopyButton } from '@wolfje/luntra-ui'

const CopyButtonSmall = () => (
  <>
    <CopyButton value="Sample text" size="sm" aria-label="Copy" />
    <CopyButton value="Sample text" size="sm" variant="outline">
      Copy
    </CopyButton>
  </>
)

export default CopyButtonSmall
