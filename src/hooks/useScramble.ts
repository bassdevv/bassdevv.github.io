import { useEffect, useState } from 'react'

const GLYPHS = 'abcdefghijklmnopqrstuvwxyz0123456789#$%&*+=/<>'
const DURATION = 320

const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]

export function useScramble(text: string, run: boolean) {
  const [scrambled, setScrambled] = useState<string | null>(null)

  useEffect(() => {
    if (!run || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / DURATION)
      if (progress >= 1) {
        setScrambled(null)
        return
      }
      const fixed = Math.floor(progress * text.length)
      setScrambled(Array.from(text, (ch, i) => (i < fixed || ch === ' ' ? ch : randomGlyph())).join(''))
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      setScrambled(null)
    }
  }, [text, run])

  return run ? (scrambled ?? text) : text
}
