import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import { BADGES, badgeUrl } from '../config/badges'
import { useI18n } from '../i18n/useI18n'
import styles from './BadgeCarousel.module.css'

const DRAG_THRESHOLD = 5
const FRICTION = 0.94

export function BadgeCarousel() {
  const { t } = useI18n()
  const e = t.education
  const viewportRef = useRef<HTMLDivElement>(null)
  const drag = useRef({ active: false, moved: false, x: 0, left: 0, lastX: 0, lastT: 0, v: 0 })
  const glide = useRef(0)
  const [view, setView] = useState({ start: 0, size: 1 })

  const measure = useCallback(() => {
    const el = viewportRef.current
    if (!el || !el.scrollWidth) return
    setView({ start: el.scrollLeft / el.scrollWidth, size: el.clientWidth / el.scrollWidth })
  }, [])

  useEffect(() => {
    const el = viewportRef.current
    if (!el) return
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(glide.current)
    }
  }, [measure])

  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

  const move = (dir: 1 | -1) => {
    const el = viewportRef.current
    if (!el) return
    cancelAnimationFrame(glide.current)
    el.scrollBy({ left: dir * el.clientWidth * 0.75, behavior: reduced() ? 'auto' : 'smooth' })
  }

  const onPointerDown = (ev: PointerEvent<HTMLDivElement>) => {
    if (ev.pointerType !== 'mouse' || ev.button !== 0) return
    const el = viewportRef.current
    if (!el) return
    cancelAnimationFrame(glide.current)
    drag.current = { active: true, moved: false, x: ev.clientX, left: el.scrollLeft, lastX: ev.clientX, lastT: ev.timeStamp, v: 0 }
  }

  const onPointerMove = (ev: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    const el = viewportRef.current
    if (!d.active || !el) return
    const dx = ev.clientX - d.x
    if (!d.moved && Math.abs(dx) > DRAG_THRESHOLD) {
      d.moved = true
      el.setPointerCapture(ev.pointerId)
      el.dataset.dragging = ''
    }
    if (!d.moved) return
    el.scrollLeft = d.left - dx
    const dt = ev.timeStamp - d.lastT || 16
    d.v = ((d.lastX - ev.clientX) / dt) * 16
    d.lastX = ev.clientX
    d.lastT = ev.timeStamp
  }

  const onPointerUp = () => {
    const d = drag.current
    const el = viewportRef.current
    if (!d.active || !el) return
    d.active = false
    delete el.dataset.dragging
    if (!d.moved || reduced()) return
    let v = d.v
    const step = () => {
      v *= FRICTION
      if (Math.abs(v) < 0.4) return
      el.scrollLeft += v
      glide.current = requestAnimationFrame(step)
    }
    glide.current = requestAnimationFrame(step)
  }

  const onClickCapture = (ev: MouseEvent) => {
    if (!drag.current.moved) return
    ev.preventDefault()
    ev.stopPropagation()
    drag.current.moved = false
  }

  const atStart = view.start <= 0.002
  const atEnd = view.start + view.size >= 0.998

  return (
    <section className={styles.block} aria-labelledby="badges-title">
      <h4 id="badges-title" className={styles.title}>
        {e.badgesTitle}
      </h4>

      <div className={styles.stage}>
        <div
          ref={viewportRef}
          className={styles.viewport}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onClickCapture={onClickCapture}
          onScroll={measure}
        >
          <ul className={styles.track}>
            {BADGES.map((b) => (
              <li key={b.id} className={styles.item}>
                <a
                  className={styles.card}
                  href={badgeUrl(b.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  draggable={false}
                >
                  <img
                    className={styles.image}
                    src={b.image}
                    alt={`${b.name} · IBM · ${e.verify}`}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                  <span className={styles.cta} aria-hidden>
                    {e.viewOnCredly}
                    <ExternalLink size={11} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          className={`${styles.arrow} ${styles.prev}`}
          onClick={() => move(-1)}
          data-hidden={atStart || undefined}
          tabIndex={atStart ? -1 : undefined}
          aria-label={e.prev}
        >
          <ChevronLeft size={18} aria-hidden />
        </button>
        <button
          type="button"
          className={`${styles.arrow} ${styles.next}`}
          onClick={() => move(1)}
          data-hidden={atEnd || undefined}
          tabIndex={atEnd ? -1 : undefined}
          aria-label={e.next}
        >
          <ChevronRight size={18} aria-hidden />
        </button>
      </div>
    </section>
  )
}
