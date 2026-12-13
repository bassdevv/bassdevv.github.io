import { Plus } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { Section } from '../components/Section'
import { TechIcon } from '../components/icons/TechIcon'
import { TECH, TECH_FILTERS, type Tech, type TechFilter } from '../config/tech'
import { useI18n } from '../i18n/useI18n'
import styles from './TechStack.module.css'

const ZAP_MS = 1100
const ZAP_COOLDOWN = 2500

const inFilter = (f: TechFilter) =>
  f === 'all' ? TECH : TECH.filter((t) => t.categories.includes(f))

export function TechStack() {
  const { t } = useI18n()
  const [filter, setFilter] = useState<TechFilter>('all')
  const [open, setOpen] = useState<string | null>(null)
  const [zap, setZap] = useState<string | null>(null)
  const lastZap = useRef(-Infinity)
  const zapTimer = useRef(0)
  const items = inFilter(filter)

  useEffect(() => () => window.clearTimeout(zapTimer.current), [])

  const toggle = (name: string, isOpen: boolean, now: number) => {
    setOpen(isOpen ? null : name)
    if (isOpen || now - lastZap.current < ZAP_COOLDOWN) return
    lastZap.current = now
    setZap(name)
    window.clearTimeout(zapTimer.current)
    zapTimer.current = window.setTimeout(() => setZap(null), ZAP_MS)
  }

  const choose = (f: TechFilter) => {
    setFilter(f)
    setOpen(null)
  }

  return (
    <Section id="stack">
      <div className={styles.filters} role="group" aria-label={t.stack.filterLabel}>
        {TECH_FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            className={styles.filter}
            aria-pressed={f === filter}
            onClick={() => choose(f)}
          >
            {t.stack.filters[f]}
            <span className={styles.count}>{inFilter(f).length}</span>
          </button>
        ))}
      </div>

      <ul key={filter} className={styles.grid} aria-live="polite">
        {items.map((x, i) => {
          const hasNote = Boolean(t.stack.notes[x.icon])
          const isOpen = open === x.name && hasNote
          return (
            <li
              key={x.name}
              style={{ '--i': i } as CSSProperties}
              className={styles.item}
              data-open={isOpen || undefined}
              data-zap={zap === x.name || undefined}
            >
              <button
                type="button"
                className={styles.card}
                aria-expanded={isOpen}
                onClick={(e) => (hasNote ? toggle(x.name, isOpen, e.timeStamp) : setOpen(null))}
              >
                <span className={styles.num} aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                {hasNote && <Plus size={12} strokeWidth={2} aria-hidden className={styles.plus} />}
                <TechIcon name={x.icon} className={styles.logo} />
                <span className={styles.name}>{x.name}</span>
              </button>
              {isOpen && <Bubble tech={x} onClose={() => setOpen(null)} />}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

function Bubble({ tech, onClose }: { tech: Tech; onClose: () => void }) {
  const { t } = useI18n()
  const ref = useRef<HTMLDivElement>(null)
  const note = t.stack.notes[tech.icon]

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--shift', '0px')
    el.dataset.side = 'top'
    const margin = 12
    const r = el.getBoundingClientRect()
    const area = el.closest('ul')?.getBoundingClientRect()
    const minX = Math.max(margin, area?.left ?? 0)
    const maxX = Math.min(innerWidth - margin, area?.right ?? innerWidth)
    let shift = 0
    if (r.left < minX) shift = minX - r.left
    else if (r.right > maxX) shift = maxX - r.right
    el.style.setProperty('--shift', `${shift}px`)
    const top = getComputedStyle(document.documentElement).getPropertyValue('--offset-top')
    if (r.top < (parseFloat(top) || 0) + margin) el.dataset.side = 'bottom'
  }, [])

  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      const li = ref.current?.parentElement
      if (li && !li.contains(e.target as Node)) onClose()
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div ref={ref} className={styles.bubble} role="dialog" aria-label={tech.name}>
      <p className={styles.note}>{note}</p>
    </div>
  )
}
