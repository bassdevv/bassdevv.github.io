import { SECTION_IDS, sectionHref, type SectionDef } from '../../config/sections'
import { useScramble } from '../../hooks/useScramble'
import { useI18n } from '../../i18n/useI18n'
import styles from './NavLink.module.css'

interface Props {
  section: SectionDef
  active: boolean
}

export function NavLink({ section, active }: Props) {
  const { t } = useI18n()
  const label = t.sections[section.id]
  const shown = useScramble(label, active)
  const Icon = section.icon
  const number = String(SECTION_IDS.indexOf(section.id) + 1).padStart(2, '0')

  return (
    <a
      href={sectionHref(section.id)}
      className={`${styles.link} ${active ? styles.active : ''}`}
      aria-current={active ? 'location' : undefined}
      aria-label={label}
      data-label={label}
    >
      <span className={styles.num} aria-hidden>
        {number}
      </span>
      <Icon className={styles.icon} size={18} strokeWidth={1.9} aria-hidden />
      <span className={styles.label} aria-hidden>
        {shown}
      </span>
    </a>
  )
}
