import { SECTION_MAP, type SectionId } from '../../config/sections'
import { SITE } from '../../config/site'
import { useClock } from '../../hooks/useClock'
import { useI18n } from '../../i18n/useI18n'
import styles from './TopBar.module.css'

export function TopBar({ active }: { active: SectionId }) {
  const { t, lang } = useI18n()
  const time = useClock(SITE.timeZone, lang === 'es' ? 'es-CL' : 'en-US')
  const group = SECTION_MAP[active].group

  return (
    <header className={styles.bar}>
      <p className={styles.path}>
        <span className={styles.group}>{t.groups[group]}</span>
        <span className={styles.sep} aria-hidden>
          /
        </span>
        <span key={active} className={styles.current}>
          {t.sections[active]}
        </span>
      </p>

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
