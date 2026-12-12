import { useEffect, useRef } from 'react'
import styles from './CursorGrid.module.css'

const QUERY = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

export function CursorGrid() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const media = matchMedia(QUERY)
    let frame = 0
    let x = 0
    let y = 0

    const draw = () => {
      frame = 0
      el.style.setProperty('--x', `${x}px`)
      el.style.setProperty('--y', `${y}px`)
      el.style.setProperty('--scroll', `${-scrollY}px`)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x = e.clientX
      y = e.clientY
      el.toggleAttribute('data-visible', true)
      schedule()
    }
    const leave = () => el.toggleAttribute('data-visible', false)

    const start = () => {
      addEventListener('pointermove', move, { passive: true })
      addEventListener('scroll', schedule, { passive: true })
      document.documentElement.addEventListener('pointerleave', leave)
    }
    const stop = () => {
      removeEventListener('pointermove', move)
      removeEventListener('scroll', schedule)
      document.documentElement.removeEventListener('pointerleave', leave)
      cancelAnimationFrame(frame)
      frame = 0
      leave()
    }
    const sync = () => (media.matches ? start() : stop())

    sync()
    media.addEventListener('change', sync)
    return () => {
      media.removeEventListener('change', sync)
      stop()
    }
  }, [])

  return <div ref={ref} className={styles.grid} aria-hidden />
}
