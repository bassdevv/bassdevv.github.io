import { SECTION_MAP, type SectionId } from '../../config/sections'
import { SITE } from '../../config/site'
import styles from './TopBar.module.css'

export function ConsolePath({ active, className }: { active: SectionId; className?: string }) {
  const slug = SECTION_MAP[active].slug

  return (
    <p className={[styles.path, className].filter(Boolean).join(' ')}>
      <span className={styles.user}>
        {SITE.user}@{SITE.host}
      </span>
      <span className={styles.sep}>:</span>
      <span key={slug} className={styles.dir}>
        ~/{slug}/
      </span>
      <span className={styles.caret} aria-hidden />
    </p>
  )
}
