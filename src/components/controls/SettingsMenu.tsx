import { Settings } from 'lucide-react'
import { useEffect, useId, useRef } from 'react'
import { useI18n } from '../../i18n/useI18n'
import controls from './Controls.module.css'
import { LangToggle } from './LangToggle'
import styles from './SettingsMenu.module.css'
import { ThemeSwitch } from './ThemeSwitch'

/** Same breakpoint as the mobile header (SubNav.module.css). */
const MOBILE = '(max-width: 767.98px)'

/** Gear button that opens a small panel with the language and theme toggles. */
export function SettingsMenu() {
  const { t } = useI18n()
  const id = useId()
  const panel = useRef<HTMLDivElement>(null)

  // The menu only lives in the mobile header: close it when the layout leaves
  // mobile, so it doesn't reappear open when the screen shrinks again.
  useEffect(() => {
    const mq = matchMedia(MOBILE)
    const close = () => {
      const el = panel.current
      if (!mq.matches && el?.matches(':popover-open')) el.hidePopover()
    }
    mq.addEventListener('change', close)
    return () => mq.removeEventListener('change', close)
  }, [])

  return (
    <>
      <button
        type="button"
        className={`${controls.round} ${styles.trigger}`}
        popoverTarget={id}
        aria-label={t.ui.settings}
        title={t.ui.settings}
      >
        <Settings size={17} strokeWidth={2} aria-hidden />
      </button>
      <div ref={panel} id={id} popover="auto" className={styles.panel} role="dialog" aria-label={t.ui.settings}>
        <div className={styles.row}>
          <span>{t.ui.langLabel}</span>
          <LangToggle />
        </div>
        <div className={styles.row}>
          <span>{t.ui.themeLabel}</span>
          <ThemeSwitch />
        </div>
      </div>
    </>
  )
}
