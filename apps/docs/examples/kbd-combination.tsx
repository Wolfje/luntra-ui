import { Kbd, KbdGroup } from '@wolfje/luntra-ui'

const KbdCombination = () => (
  <div className="grid gap-4 font-normal text-ink-muted text-ui">
    <p className="flex items-center gap-3">
      On a Mac{' '}
      <KbdGroup>
        <Kbd>⇧</Kbd>
        <Kbd>⌘</Kbd>
        <Kbd>P</Kbd>
      </KbdGroup>
    </p>
    <p className="flex items-center gap-3">
      On Windows and Linux{' '}
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>Shift</Kbd>
        <Kbd>P</Kbd>
      </KbdGroup>
    </p>
    <p className="flex items-center gap-3">
      One after the other{' '}
      <span className="flex items-center gap-2">
        <Kbd>G</Kbd> then <Kbd>P</Kbd>
      </span>
    </p>
  </div>
)

export default KbdCombination
