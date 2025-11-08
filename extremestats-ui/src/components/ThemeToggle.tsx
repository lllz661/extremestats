import { Button } from './ui/Button'
import { useTheme } from '../hooks/useTheme'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  return (
    <Button variant="ghost" onClick={toggle} aria-label="Toggle theme">
      {theme === 'dark' ? '🌙' : '☀️'}
    </Button>
  )
}
