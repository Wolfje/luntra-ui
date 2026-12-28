import { Button, Kbd, KbdGroup } from '@wolfje/luntra-ui'

const KbdButton = () => (
  <>
    <Button variant="outline">
      Cancel <Kbd className="max-md:hidden">Esc</Kbd>
    </Button>
    <Button>
      Save{' '}
      <KbdGroup className="max-md:hidden">
        <Kbd variant="inverse">Ctrl</Kbd>
        <Kbd variant="inverse">S</Kbd>
      </KbdGroup>
    </Button>
  </>
)

export default KbdButton
