import { ArrowDown } from 'lucide-react'
import type { ReactNode } from 'react'
import { SECTION_MAP, type SectionId } from '../config/sections'
import { useInView } from '../hooks/useInView'
import { useI18n } from '../i18n/useI18n'
import styles from './Section.module.css'

interface Props {
  id: SectionId
  hero?: boolean
  children?: ReactNode
}

export function Section({ id, hero = false, children }: Props) {
  const { t } = useI18n()
  const [ref, inView] = useInView<HTMLElement>()
  const def = SECTION_MAP[id]
  const Icon = def.icon
  const titleId = `${id}-title`
  const Heading = hero ? 'h1' : 'h2'

  return (
    <section
      id={id}
      ref={ref}
      className={`${styles.section} ${hero ? styles.hero : ''}`}
      data-visible={inView}
      aria-labelledby={titleId}
    >
      <header className={styles.header}>
        <p className={styles.eyebrow}>
          <span className={styles.tag}>
            <Icon size={14} strokeWidth={2.2} aria-hidden />
          </span>
          <span className={styles.path}>~/{def.slug}/</span>
          <span className={styles.group}>{'// '}{t.groups[def.group]}</span>
        </p>
        <Heading id={titleId} className={styles.title}>
          {t.sections[id]}
          {hero && <span className={styles.cursor} aria-hidden />}
        </Heading>
      </header>

      <div className={styles.body}>
        {children ?? (
          <p className={styles.placeholder}>
            <span className={styles.prompt} aria-hidden>
              $
            </span>
            {t.ui.soon}
            <span className={styles.dots} aria-hidden />
          </p>
        )}
      </div>

      {hero && (
        <a href="#education" className={styles.scroll}>
          <ArrowDown size={14} aria-hidden />
          {t.ui.scroll}
        </a>
      )}
    </section>
  )
}
