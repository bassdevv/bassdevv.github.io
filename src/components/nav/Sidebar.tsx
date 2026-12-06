import type { CSSProperties } from 'react'
import { SECTIONS, SECTION_IDS, type SectionId } from '../../config/sections'
import { useI18n } from '../../i18n/useI18n'
import { BrandLink } from '../brand/Brand'
import { LangToggle } from '../controls/LangToggle'
import { PetToggle } from '../controls/PetToggle'
import { ThemeToggle } from '../controls/ThemeToggle'
import { NavLink } from './NavLink'
import styles from './Sidebar.module.css'

const pad = (n: number) => String(n).padStart(2, '0')

export function Sidebar({ active }: { active: SectionId }) {
  const { t } = useI18n()
  const index = SECTION_IDS.indexOf(active)

  return (
    <aside className={styles.sidebar}>
      <BrandLink className={styles.brand} textClassName={styles.brandText} withText />

      <nav className={styles.nav} aria-label={t.ui.nav}>
        <ul className={styles.list} style={{ '--i': index } as CSSProperties}>
          <li className={styles.indicator} aria-hidden />
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <NavLink section={s} active={s.id === active} />
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.footer}>
        <div className={styles.progress} aria-hidden>
          <span className={styles.cells}>
            {SECTIONS.map((s, i) => (
              <i
                key={s.id}
                data-state={i < index ? 'done' : i === index ? 'now' : 'todo'}
              />
            ))}
          </span>
          <span className={styles.count}>
            {pad(index + 1)}
            <em>/{pad(SECTIONS.length)}</em>
          </span>
        </div>
        <div className={styles.controls}>
          <LangToggle />
          <div className={styles.buttons}>
            <PetToggle />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </aside>
  )
}
