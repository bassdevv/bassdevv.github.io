import { Moon, Sun } from 'lucide-react'
import { useI18n } from '../../i18n/useI18n'
import { useTheme } from '../../theme/useTheme'
import styles from './Controls.module.css'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const { t } = useI18n()
  const label = theme === 'dark' ? t.ui.toLight : t.ui.toDark
  const Icon = theme === 'dark' ? Sun : Moon

  return (
    <button
      type="button"
      className={styles.round}
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      <Icon size={17} strokeWidth={2} aria-hidden />
    </button>
  )
}
