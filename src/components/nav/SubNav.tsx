import { GROUPS, SECTION_MAP, sectionHref, type SectionId } from '../../config/sections'
import { useI18n } from '../../i18n/useI18n'
import { BrandLink } from '../brand/Brand'
import { SettingsMenu } from '../controls/SettingsMenu'
import { ConsolePath } from '../layout/ConsolePath'
import styles from './SubNav.module.css'

export function SubNav({ active }: { active: SectionId }) {
  const { t } = useI18n()
  const groupId = SECTION_MAP[active].group
  const group = GROUPS.find((g) => g.id === groupId) ?? GROUPS[0]

  return (
    <header className={styles.bar}>
      <div className={styles.top}>
        <BrandLink />
        <ConsolePath active={active} className={styles.console} />
        <div className={styles.controls}>
          <SettingsMenu />
        </div>
      </div>
      <div className={styles.row}>
        <span className={styles.group}>{t.groups[group.id]}</span>
        <nav className={styles.nav} aria-label={t.ui.subnav}>
          <ul key={group.id} className={styles.pills}>
            {group.sections.map((id) => {
              const isActive = id === active
              return (
                <li key={id}>
                  <a
                    href={sectionHref(id)}
                    className={`${styles.pill} ${isActive ? styles.active : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    {t.sections[id]}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
