import { CopyButton } from '@wolfje/luntra-ui'

const CopyButtonBasic = () => (
  <>
    <CopyButton value="https://acme.example.com/p/checkout" aria-label="Copy link" />
    <CopyButton value="https://acme.example.com/p/checkout" variant="outline">
      Copy link
    </CopyButton>
  </>
)

export default CopyButtonBasic
