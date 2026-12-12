import type { CSSProperties } from 'react'
import { GROUPS, SECTION_MAP, sectionHref, type SectionId } from '../../config/sections'
import { useI18n } from '../../i18n/useI18n'
import styles from './BottomNav.module.css'

export function BottomNav({ active }: { active: SectionId }) {
  const { t } = useI18n()
  const activeGroup = SECTION_MAP[active].group
  const index = GROUPS.findIndex((g) => g.id === activeGroup)

  return (
    <nav
      className={styles.bar}
      aria-label={t.ui.groupsNav}
      style={{ '--g': index } as CSSProperties}
    >
      <span className={styles.indicator} aria-hidden />
      {GROUPS.map((g) => {
        const Icon = g.icon
        const isActive = g.id === activeGroup
        return (
          <a
            key={g.id}
            href={sectionHref(g.sections[0])}
            className={`${styles.item} ${isActive ? styles.active : ''}`}
            aria-current={isActive ? 'location' : undefined}
          >
            <Icon size={22} strokeWidth={2} aria-hidden />
            <span>{t.groups[g.id]}</span>
          </a>
        )
      })}
    </nav>
  )
}
