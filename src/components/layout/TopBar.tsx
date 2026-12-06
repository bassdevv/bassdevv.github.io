import type { SectionId } from '../../config/sections'
import { SITE } from '../../config/site'
import { useClock } from '../../hooks/useClock'
import { useI18n } from '../../i18n/useI18n'
import { ConsolePath } from './ConsolePath'
import styles from './TopBar.module.css'

export function TopBar({ active }: { active: SectionId }) {
  const { t, lang } = useI18n()
  const time = useClock(SITE.timeZone, lang === 'es' ? 'es-CL' : 'en-US')

  return (
    <header className={styles.bar}>
      <ConsolePath active={active} />

      <div className={styles.meta}>
        {SITE.available && (
          <span className={styles.status}>
            <span className={styles.dot} aria-hidden />
            {t.header.available}
          </span>
        )}
        <span className={styles.clock} title={t.header.localTime}>
          {time}
        </span>
      </div>
    </header>
  )
}
