import { ArrowDown } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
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

let pointer: { x: number; y: number } | null = null

if (typeof window !== 'undefined') {
  window.addEventListener(
    'pointermove',
    (e) => {
      pointer = e.pointerType === 'mouse' ? { x: e.clientX, y: e.clientY } : null
    },
    { passive: true, capture: true },
  )
  document.documentElement.addEventListener('pointerleave', () => {
    pointer = null
  })
}

export function Section({ id, hero = false, children }: Props) {
  const { t } = useI18n()
  const [ref, inView] = useInView<HTMLElement>()
  const def = SECTION_MAP[id]
  const index = SECTION_IDS.indexOf(id)
  const number = pad(index + 1)
  const titleId = `${id}-title`
  const Heading = hero ? 'h1' : 'h2'
  const pending = children === undefined
  const numeralRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href]')
      const el = numeralRef.current
      if (!link || !el || link.getAttribute('href') !== `#${id}`) return
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
      el.removeAttribute('data-flash')
      void el.offsetWidth
      el.setAttribute('data-flash', '')
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [id])

  useEffect(() => {
    let frame = 0
    const check = () => {
      frame = 0
      const el = numeralRef.current
      if (!el) return
      if (!pointer) {
        el.removeAttribute('data-lit')
        return
      }
      const r = el.getBoundingClientRect()
      const inside = pointer.x >= r.left && pointer.x <= r.right && pointer.y >= r.top && pointer.y <= r.bottom
      el.toggleAttribute('data-lit', inside)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    window.addEventListener('pointermove', schedule, { passive: true })
    window.addEventListener('scroll', schedule, { passive: true })
    document.documentElement.addEventListener('pointerleave', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', schedule)
      window.removeEventListener('scroll', schedule)
      document.documentElement.removeEventListener('pointerleave', schedule)
    }
  }, [])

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
      <span
        ref={numeralRef}
        className={styles.numeral}
        aria-hidden
        onAnimationEnd={(e) => e.currentTarget.removeAttribute('data-flash')}
      >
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
