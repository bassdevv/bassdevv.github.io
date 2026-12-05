import { Moon, Sun } from 'lucide-react'
import { useI18n } from '../../i18n/useI18n'
import { useTheme } from '../../theme/useTheme'
import { Segmented } from './Segmented'

/** Light / dark choice as two buttons, used in the settings panel. */
export function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme()
  const { t } = useI18n()

  return (
    <Segmented
      label={t.ui.themeLabel}
      value={theme}
      onChange={toggleTheme}
      options={[
        { value: 'light', label: <Sun size={15} strokeWidth={2} aria-hidden />, title: t.ui.toLight },
        { value: 'dark', label: <Moon size={15} strokeWidth={2} aria-hidden />, title: t.ui.toDark },
      ]}
    />
  )
}
