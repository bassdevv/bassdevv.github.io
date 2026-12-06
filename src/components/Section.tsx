import { ArrowDown } from 'lucide-react'
import type { ReactNode } from 'react'
import { SECTION_IDS, SECTION_MAP, type SectionId } from '../config/sections'
import { useInView } from '../hooks/useInView'
import { useI18n } from '../i18n/useI18n'
import styles from './Section.module.css'

interface Props {
  id: SectionId
  hero?: boolean
  children?: ReactNode
}

const pad = (n: number) => String(n).padStart(2, '0')

export function Section({ id, hero = false, children }: Props) {
  const { t } = useI18n()
  const [ref, inView] = useInView<HTMLElement>()
  const def = SECTION_MAP[id]
  const index = SECTION_IDS.indexOf(id)
  const number = pad(index + 1)
  const titleId = `${id}-title`
  const Heading = hero ? 'h1' : 'h2'
  const pending = children === undefined

  const classes = [styles.section, hero && styles.hero, pending && styles.pending]
    .filter(Boolean)
    .join(' ')

  return (
    <section
      id={id}
      ref={ref}
      className={classes}
      data-visible={inView}
      data-band={index % 2 === 1 || undefined}
      aria-labelledby={titleId}
    >
      <span className={styles.numeral} aria-hidden>
        {number}
      </span>

      <header className={styles.header}>
        <p className={styles.meta}>
          <span className={styles.index}>{number}</span>
          <span className={styles.total}>/ {pad(SECTION_IDS.length)}</span>
          <span className={styles.group}>{t.groups[def.group]}</span>
        </p>
        <Heading id={titleId} className={styles.title}>
          {t.sections[id]}
        </Heading>
      </header>

      <div className={styles.body}>
        {children ?? (
          <div className={styles.placeholder}>
            <p className={styles.status}>
              <span className={styles.pulse} aria-hidden />
              {t.ui.soon}
            </p>
            <span className={styles.hatch} aria-hidden />
          </div>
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
