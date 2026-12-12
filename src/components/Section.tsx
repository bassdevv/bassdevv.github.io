import { ArrowDown } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import { SECTION_IDS, SECTION_MAP, sectionHref, type SectionId } from '../config/sections'
import { useInView } from '../hooks/useInView'
import { useI18n } from '../i18n/useI18n'
import styles from './Section.module.css'

interface Props {
  id: SectionId
  hero?: boolean
  children?: ReactNode
}

const pad = (n: number) => String(n).padStart(2, '0')

const TOP_BAND = 0.35
const numerals = new Set<HTMLElement>()
const lastTop = new WeakMap<HTMLElement, number>()
let topmost: HTMLElement | null = null
let frame = 0

const flash = (el: HTMLElement) => {
  if (el.hasAttribute('data-flash') || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  el.setAttribute('data-flash', '')
}

const pickTopmost = () => {
  frame = 0
  let top: HTMLElement | null = null
  let topY = Infinity
  const bottomBar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bottomnav-h')) || 0
  const floor = window.innerHeight - bottomBar
  for (const el of numerals) {
    const section = el.parentElement
    const ceiling = section ? parseFloat(getComputedStyle(section).scrollMarginTop) || 0 : 0
    const r = el.getBoundingClientRect()
    const band = ceiling + (floor - ceiling) * TOP_BAND
    const prev = lastTop.get(el)
    lastTop.set(el, r.top)
    const inBand = r.top >= ceiling && r.top <= band && r.bottom <= floor
    const crossed = prev !== undefined && ((prev > band && r.top < ceiling) || (prev < ceiling && r.top > band))
    if ((inBand || crossed) && r.top < topY) {
      top = el
      topY = r.top
    }
  }
  if (top && top !== topmost) flash(top)
  topmost = top
}

const schedulePick = () => {
  if (!frame) frame = requestAnimationFrame(pickTopmost)
}

const watchNumeral = (el: HTMLElement) => {
  if (!numerals.size) {
    window.addEventListener('scroll', schedulePick, { passive: true })
    window.addEventListener('resize', schedulePick)
  }
  numerals.add(el)
  schedulePick()
  return () => {
    numerals.delete(el)
    if (topmost === el) topmost = null
    if (numerals.size) return
    cancelAnimationFrame(frame)
    frame = 0
    window.removeEventListener('scroll', schedulePick)
    window.removeEventListener('resize', schedulePick)
  }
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
    const el = numeralRef.current
    if (!el) return
    return watchNumeral(el)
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
        <a href={sectionHref('education')} className={styles.scroll}>
          <ArrowDown size={14} aria-hidden />
          {t.ui.scroll}
        </a>
      )}
    </section>
  )
}
