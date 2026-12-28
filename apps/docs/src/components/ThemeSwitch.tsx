import { Button } from '@wolfje/luntra-ui'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/lib/theme'

export const ThemeSwitch = () => {
  const [isDark, setDark] = useTheme()
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Dark mode"
      aria-pressed={isDark}
      onClick={() => setDark(!isDark)}
    >
      <Sun aria-hidden="true" className="size-5 dark:hidden" />
      <Moon aria-hidden="true" className="hidden size-5 dark:block" />
    </Button>
  )
}
