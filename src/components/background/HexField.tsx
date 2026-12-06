import { useEffect, useRef } from 'react'
import styles from './HexField.module.css'

const GLYPHS = '0123456789abcdef'
const CELL = 24
const RADIUS = 150
const DECAY = 0.93
const AMBIENT = 0.25
const MAX_ALPHA = 0.4

const randomGlyph = () => Math.floor(Math.random() * GLYPHS.length)

export function HexField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: 0, y: 0, on: false }
    const active = new Set<number>()
    let cols = 0
    let rows = 0
    let chars = new Uint8Array(0)
    let energy = new Float32Array(0)
    let accent = ''
    let frame = 0
    let resizeFrame = 0
    let alive = true

    const readStyle = () => {
      const cs = getComputedStyle(canvas)
      accent = cs.getPropertyValue('--accent').trim()
      ctx.fillStyle = accent
      ctx.font = `500 12px ${cs.getPropertyValue('--mono').trim()}`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
    }

    const drawCell = (i: number) => {
      const x = (i % cols) * CELL
      const y = Math.floor(i / cols) * CELL
      const e = energy[i]
      ctx.clearRect(x, y, CELL, CELL)
      if (e <= 0) return
      const glyph = GLYPHS[chars[i]]
      ctx.globalAlpha = Math.min(1, e * 1.1) * MAX_ALPHA
      ctx.fillText(e > 0.55 ? glyph.toUpperCase() : glyph, x + CELL / 2, y + CELL / 2)
    }

    const drawAll = () => {
      ctx.clearRect(0, 0, cols * CELL, rows * CELL)
      ctx.fillStyle = accent
      for (const i of active) drawCell(i)
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = window.innerWidth
      const h = window.innerHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.ceil(w / CELL)
      rows = Math.ceil(h / CELL)
      chars = Uint8Array.from({ length: cols * rows }, randomGlyph)
      energy = new Float32Array(cols * rows)
      active.clear()
      readStyle()
      drawAll()
    }

    const excite = () => {
      const c0 = Math.max(0, Math.floor((pointer.x - RADIUS) / CELL))
      const c1 = Math.min(cols - 1, Math.floor((pointer.x + RADIUS) / CELL))
      const r0 = Math.max(0, Math.floor((pointer.y - RADIUS) / CELL))
      const r1 = Math.min(rows - 1, Math.floor((pointer.y + RADIUS) / CELL))
      for (let r = r0; r <= r1; r++) {
        for (let c = c0; c <= c1; c++) {
          const d = Math.hypot(c * CELL + CELL / 2 - pointer.x, r * CELL + CELL / 2 - pointer.y)
          if (d >= RADIUS) continue
          const t = 1 - d / RADIUS
          const e = t * t
          const i = r * cols + c
          if (e > energy[i]) {
            energy[i] = e
            active.add(i)
          }
        }
      }
    }

    const tick = () => {
      if (pointer.on) excite()

      if (Math.random() < AMBIENT && chars.length) {
        const i = Math.floor(Math.random() * chars.length)
        energy[i] = Math.max(energy[i], 0.2 + Math.random() * 0.3)
        active.add(i)
      }

      for (const i of active) {
        energy[i] *= DECAY
        if (Math.random() < energy[i] * 0.6) chars[i] = randomGlyph()
        if (energy[i] < 0.01) {
          energy[i] = 0
          active.delete(i)
        }
        drawCell(i)
      }

      frame = requestAnimationFrame(tick)
    }

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.on = true
    }
    const onLeave = () => {
      pointer.on = false
    }
    const onResize = () => {
      cancelAnimationFrame(resizeFrame)
      resizeFrame = requestAnimationFrame(resize)
    }

    const themeObserver = new MutationObserver(() => {
      readStyle()
      drawAll()
    })

    resize()
    document.fonts.ready.then(() => {
      if (!alive) return
      readStyle()
      drawAll()
    })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    window.addEventListener('resize', onResize)

    if (!reduce) {
      window.addEventListener('pointermove', onMove, { passive: true })
      window.addEventListener('pointerdown', onMove, { passive: true })
      window.addEventListener('pointerup', onLeave)
      window.addEventListener('pointercancel', onLeave)
      document.documentElement.addEventListener('pointerleave', onLeave)
      window.addEventListener('blur', onLeave)
      frame = requestAnimationFrame(tick)
    }

    return () => {
      alive = false
      cancelAnimationFrame(frame)
      cancelAnimationFrame(resizeFrame)
      themeObserver.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onMove)
      window.removeEventListener('pointerup', onLeave)
      window.removeEventListener('pointercancel', onLeave)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [])

  return <canvas ref={ref} className={styles.canvas} aria-hidden />
}
