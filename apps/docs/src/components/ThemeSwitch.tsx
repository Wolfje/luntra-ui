import { Toggle } from '@wolfje/luntra-ui'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/lib/theme'

export const ThemeSwitch = () => {
  const [isDark, setDark] = useTheme()
  return (
    <Toggle
      aria-label="Dark mode"
      pressed={isDark}
      onPressedChange={setDark}
      // The icon already changes, so the button doesn't turn blue as well.
      className="text-ink data-pressed:bg-transparent data-pressed:text-ink data-pressed:ring-0 data-pressed:hover:bg-hover"
    >
      <Sun aria-hidden="true" className="size-5 dark:hidden" />
      <Moon aria-hidden="true" className="hidden size-5 dark:block" />
    </Toggle>
  )
}
