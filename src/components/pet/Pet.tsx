import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent as ReactFocusEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import back from '../../assets/pet/back.webp'
import blink from '../../assets/pet/blink.webp'
import coffee from '../../assets/pet/coffee.webp'
import idle from '../../assets/pet/idle.webp'
import laptopScreen from '../../assets/pet/laptop-screen.png'
import landed from '../../assets/pet/landed.webp'
import laptop from '../../assets/pet/laptop.webp'
import phoneScreen from '../../assets/pet/phone-screen.png'
import phone from '../../assets/pet/phone.webp'
import sleep from '../../assets/pet/sleep.webp'
import sucked from '../../assets/pet/sucked.webp'
import think from '../../assets/pet/think.webp'
import wave from '../../assets/pet/wave.webp'
import type { SectionId } from '../../config/sections'
import { useI18n } from '../../i18n/useI18n'
import styles from './Pet.module.css'
import { usePetEnabled } from './petStore'

const POSES = { idle, wave, think, coffee, sleep, laptop, phone }
type Pose = keyof typeof POSES
const STUNTS = { sucked, back, landed }
type Stunt = keyof typeof STUNTS

const ACTIVITIES: Pose[] = ['laptop', 'coffee', 'think']
const HOLD: Partial<Record<Pose, [number, number]>> = {
  idle: [5000, 8000],
  wave: [4000, 6000],
  laptop: [12000, 16000],
  phone: [9000, 12000],
  coffee: [10000, 14000],
  think: [9000, 12000],
}
const NEXT: Partial<Record<Pose, Pose>> = { laptop: 'phone' }
const SCREENS: Partial<Record<Pose, string>> = { laptop: laptopScreen, phone: phoneScreen }
const TAPS: Partial<Record<Pose, string[]>> = {
  laptop: ['inset(65% 31.2% 25.8% 47.4%)'],
  phone: ['inset(60.8% 56.1% 34.2% 30.8%)', 'inset(61.4% 40.7% 33.1% 43.5%)'],
}

const maskOf = (url: string): CSSProperties => ({
  maskImage: `url(${url})`,
  WebkitMaskImage: `url(${url})`,
})
const SECTION_POSE: Record<SectionId, Pose> = {
  about: 'wave',
  education: 'think',
  stack: 'laptop',
  experience: 'laptop',
  portfolio: 'phone',
  services: 'coffee',
  process: 'think',
  updates: 'phone',
  contact: 'wave',
}
const SITTING: Pose[] = ['laptop', 'phone']
const POSTURE_MS = 420
const SWAP_MS = 300
const LOOKING: Pose[] = ['idle', 'wave']
const EYE_CENTER = { x: 132 / 253, y: 95 / 360 }
const EYE_RANGE = { x: 3.2, y: 2.4 }
type Phase = 'shown' | 'leaving' | 'hidden' | 'arriving'

const WARP_MS = 1100
const LAND_AT = 700
const LANDED_MS = 1400
const GREET_DELAY = 500
const TICKLE_GAP = 400
const LINE_DELAY = 280
const LAUGH_MS = 1300
const MIN_GAP = 900
const SECTION_SETTLE = 700
const HIT_ALPHA = 40
const SLEEP_AFTER = 60000
const BUBBLE_MS = 1700

const pick = <T,>(list: T[], not?: T) => {
  const options = list.filter((x) => x !== not)
  return options[Math.floor(Math.random() * options.length)]
}

const between = (min: number, max: number) => min + Math.random() * (max - min)

export function Pet({ active }: { active: SectionId }) {
  const { t } = useI18n()
  const [pose, setPose] = useState<Pose>('idle')
  const [bubble, setBubble] = useState<string | null>(null)
  const swapTimer = useRef(0)
  const figureRef = useRef<HTMLSpanElement>(null)
  const dockRef = useRef<HTMLDivElement>(null)
  const poseRef = useRef<Pose>('idle')
  const hovering = useRef(false)
  const sleeping = useRef(false)
  const lastActivity = useRef<Pose | undefined>(undefined)
  const lineIndex = useRef(0)
  const lastClick = useRef(0)
  const lineTimer = useRef(0)
  const bubbleTimer = useRef(0)
  const pendingTimer = useRef(0)
  const lastSwitch = useRef(0)
  const bubbleUntil = useRef(0)
  const hitMaps = useRef<Partial<Record<Pose, ImageData>>>({})
  const [hit, setHit] = useState(false)
  const [laughing, setLaughing] = useState(0)
  const [laughBits, setLaughBits] = useState<CSSProperties[]>([])
  const laughTimer = useRef(0)
  const enabled = usePetEnabled()
  const [phase, setPhase] = useState<Phase>(enabled ? 'shown' : 'hidden')
  const [wasEnabled, setWasEnabled] = useState(enabled)
  const [stunt, setStunt] = useState<Stunt | null>(null)

  if (enabled !== wasEnabled) {
    setWasEnabled(enabled)
    setPhase(enabled ? 'arriving' : 'leaving')
    setStunt(enabled ? 'back' : 'sucked')
  }

  const say = useCallback((text: string) => {
    window.clearTimeout(bubbleTimer.current)
    setBubble(text)
    bubbleUntil.current = performance.now() + BUBBLE_MS
    bubbleTimer.current = window.setTimeout(() => setBubble(null), BUBBLE_MS)
  }, [])

  const hop = useCallback((posture: boolean, swap: () => void) => {
    window.clearTimeout(swapTimer.current)
    const figure = figureRef.current
    if (!figure || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      swap()
      return
    }
    const ms = posture ? POSTURE_MS : SWAP_MS
    figure.animate(
      [
        { transform: 'none' },
        { transform: posture ? 'translateY(2%) scale(1.05, 0.9)' : 'scale(1.03, 0.95)', offset: 0.3 },
        { transform: posture ? 'translateY(-8%) scale(0.97, 1.05)' : 'translateY(-4%) scale(0.98, 1.03)', offset: 0.6 },
        { transform: 'none' },
      ],
      { duration: ms, easing: 'ease-in-out' },
    )
    swapTimer.current = window.setTimeout(swap, ms * 0.5)
  }, [])

  const apply = useCallback(
    (next: Pose) => {
      if (poseRef.current === next) return
      lastSwitch.current = performance.now()
      const posture = SITTING.includes(poseRef.current) !== SITTING.includes(next)
      poseRef.current = next
      hop(posture, () => setPose(next))
    },
    [hop],
  )

  const go = useCallback(
    (next: Pose, patient = false) => {
      const run = () => {
        if (poseRef.current === next) return
        const ready = Math.max(lastSwitch.current + MIN_GAP, patient ? bubbleUntil.current : 0)
        const wait = ready - performance.now()
        if (wait > 0) {
          pendingTimer.current = window.setTimeout(run, wait)
          return
        }
        apply(next)
      }
      window.clearTimeout(pendingTimer.current)
      run()
    },
    [apply],
  )

  useEffect(() => {
    if (phase === 'hidden') return
    let frame = 0
    const place = () => {
      frame = 0
      const dock = dockRef.current
      const ground = document.querySelector('[data-pet-ground]')
      if (!dock || !ground) return
      const rest = window.innerHeight - parseFloat(getComputedStyle(dock).bottom)
      const lift = Math.max(0, rest - ground.getBoundingClientRect().bottom)
      dock.style.translate = lift ? `0 ${-lift}px` : ''
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(place)
    }
    place()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 'leaving' && phase !== 'arriving') return
    const id = window.setTimeout(() => setPhase(phase === 'leaving' ? 'hidden' : 'shown'), WARP_MS)
    return () => window.clearTimeout(id)
  }, [phase])

  useEffect(() => {
    const id =
      phase === 'arriving'
        ? window.setTimeout(() => setStunt('landed'), LAND_AT)
        : phase === 'shown' && stunt === 'landed'
          ? window.setTimeout(() => {
              sleeping.current = false
              window.clearTimeout(pendingTimer.current)
              lastSwitch.current = performance.now()
              poseRef.current = 'wave'
              hop(true, () => {
                setStunt(null)
                setPose('wave')
                say(t.pet.hello)
              })
            }, LANDED_MS)
          : 0
    return () => window.clearTimeout(id)
  }, [phase, stunt, hop, say, t])

  const greeted = useRef(false)

  useEffect(() => {
    if (phase === 'arriving') greeted.current = true
    if (greeted.current || phase !== 'shown') return
    const id = window.setTimeout(() => {
      greeted.current = true
      go('wave')
      say(t.pet.hello)
    }, GREET_DELAY)
    return () => window.clearTimeout(id)
  }, [phase, go, say, t])

  useEffect(() => {
    for (const p of Object.keys(POSES) as Pose[]) {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = img.naturalWidth
        canvas.height = img.naturalHeight
        const ctx = canvas.getContext('2d', { willReadFrequently: true })
        if (!ctx) return
        ctx.drawImage(img, 0, 0)
        hitMaps.current[p] = ctx.getImageData(0, 0, canvas.width, canvas.height)
      }
      img.src = POSES[p]
    }
  }, [])

  const isOnFigure = (x: number, y: number) => {
    const figure = figureRef.current
    const map = hitMaps.current[poseRef.current]
    if (!figure || !map) return false
    const r = figure.getBoundingClientRect()
    const px = Math.floor(((x - r.left) / r.width) * map.width)
    const py = Math.floor(((y - r.top) / r.height) * map.height)
    if (px < 0 || py < 0 || px >= map.width || py >= map.height) return false
    return map.data[(py * map.width + px) * 4 + 3] > HIT_ALPHA
  }

  useEffect(() => {
    let sleepTimer = 0
    const wake = () => {
      window.clearTimeout(sleepTimer)
      if (sleeping.current) {
        sleeping.current = false
        go('idle')
      }
      sleepTimer = window.setTimeout(() => {
        if (hovering.current) return
        sleeping.current = true
        go('sleep')
      }, SLEEP_AFTER)
    }

    wake()
    window.addEventListener('pointermove', wake, { passive: true })
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('keydown', wake)
    return () => {
      window.clearTimeout(sleepTimer)
      window.removeEventListener('pointermove', wake)
      window.removeEventListener('scroll', wake)
      window.removeEventListener('keydown', wake)
    }
  }, [go])

  useEffect(() => {
    const id = window.setTimeout(() => {
      if (hovering.current) return
      sleeping.current = false
      go(SECTION_POSE[active], true)
    }, SECTION_SETTLE)
    return () => window.clearTimeout(id)
  }, [active, go])

  useEffect(() => {
    const hold = HOLD[pose]
    if (hovering.current || !hold) return
    const id = window.setTimeout(() => {
      if (pose !== 'idle') {
        go(NEXT[pose] ?? 'idle', true)
        return
      }
      const next = pick(ACTIVITIES, lastActivity.current)
      lastActivity.current = next
      go(next, true)
    }, between(...hold))
    return () => window.clearTimeout(id)
  }, [pose, go])

  useEffect(() => {
    const look = (e: PointerEvent) => {
      const figure = figureRef.current
      if (!figure) return
      const r = figure.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width * EYE_CENTER.x)
      const dy = e.clientY - (r.top + r.height * EYE_CENTER.y)
      const d = Math.hypot(dx, dy) || 1
      const k = Math.min(1, d / 160)
      figure.style.setProperty('--look-x', `${(dx / d) * k * EYE_RANGE.x}px`)
      figure.style.setProperty('--look-y', `${(dy / d) * k * EYE_RANGE.y}px`)
    }
    window.addEventListener('pointermove', look, { passive: true })
    return () => window.removeEventListener('pointermove', look)
  }, [])

  useEffect(
    () => () => {
      window.clearTimeout(bubbleTimer.current)
      window.clearTimeout(swapTimer.current)
      window.clearTimeout(pendingTimer.current)
      window.clearTimeout(lineTimer.current)
      window.clearTimeout(laughTimer.current)
    },
    [],
  )

  const onEnter = () => {
    if (hovering.current) return
    hovering.current = true
    sleeping.current = false
    go('wave')
    say(t.pet.hello)
  }

  const onLeave = () => {
    setHit(false)
    if (!hovering.current) return
    hovering.current = false
    go('idle')
  }

  const onPointerMove = (e: ReactPointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const over = isOnFigure(e.clientX, e.clientY)
    setHit(over)
    if (over) onEnter()
    else onLeave()
  }

  const onFocus = (e: ReactFocusEvent<HTMLButtonElement>) => {
    if (e.currentTarget.matches(':focus-visible')) onEnter()
  }

  const onClick = (e: ReactMouseEvent) => {
    if (e.detail > 0 && !isOnFigure(e.clientX, e.clientY)) return
    const now = performance.now()
    const rapid = now - lastClick.current < TICKLE_GAP
    lastClick.current = now
    window.clearTimeout(lineTimer.current)
    const figure = figureRef.current
    const tickle = () => {
      figure?.animate(
        [
          { transform: 'none' },
          { transform: 'rotate(-7deg)', offset: 0.18 },
          { transform: 'rotate(6deg)', offset: 0.4 },
          { transform: 'rotate(-4deg)', offset: 0.6 },
          { transform: 'rotate(2deg)', offset: 0.8 },
          { transform: 'none' },
        ],
        { duration: 650, easing: 'ease-in-out' },
      )
      say(t.pet.tickle)
      window.clearTimeout(laughTimer.current)
      setLaughing((n) => n + 1)
      setLaughBits(
        Array.from({ length: 3 }, (_, i) => {
          const side = Math.random() < 0.5 ? -1 : 1
          return {
            '--x': `${side * (6 + Math.random() * 30)}px`,
            '--r': `${side * (4 + Math.random() * 14)}deg`,
            animationDelay: `${i * 0.15 + Math.random() * 0.08}s`,
            fontSize: `${0.66 + Math.random() * 0.2}rem`,
          } as CSSProperties
        }),
      )
      laughTimer.current = window.setTimeout(() => setLaughing(0), LAUGH_MS)
    }
    if (rapid) {
      window.clearTimeout(laughTimer.current)
      window.clearTimeout(pendingTimer.current)
      sleeping.current = false
      if (LOOKING.includes(poseRef.current) && LOOKING.includes(pose)) {
        tickle()
        return
      }
      const stand = SITTING.includes(pose) ? POSTURE_MS : SWAP_MS
      apply('idle')
      laughTimer.current = window.setTimeout(tickle, stand)
      return
    }
    figure?.animate(
      [{ transform: 'none' }, { transform: 'translateY(-10px)', offset: 0.45 }, { transform: 'none' }],
      { duration: 480, easing: 'cubic-bezier(0.33, 0, 0.25, 1)' },
    )
    lineTimer.current = window.setTimeout(() => {
      const lines = t.pet.lines
      say(lines[lineIndex.current % lines.length])
      lineIndex.current += 1
    }, LINE_DELAY)
  }

  if (phase === 'hidden') return null

  const warping = phase !== 'shown'
  const text = warping ? null : bubble

  return (
    <div ref={dockRef} className={styles.dock} data-phase={phase}>
      {text && (
        <p key={text} className={styles.bubble} role="status">
          {text}
        </p>
      )}
      <button
        type="button"
        className={styles.pet}
        data-pose={stunt ?? pose}
        aria-label={t.pet.label}
        data-hit={hit || undefined}
        onPointerMove={onPointerMove}
        onPointerLeave={onLeave}
        onFocus={onFocus}
        onBlur={onLeave}
        onClick={onClick}
        disabled={warping}
      >
        <span className={styles.warp}>
          <span className={styles.ground} data-sitting={(!stunt && SITTING.includes(pose)) || undefined} aria-hidden />
          {warping &&
            (stunt === 'back' || stunt === 'sucked') &&
            [2, 1].map((n) => (
              <span key={n} className={styles.ghost} style={{ '--n': n } as CSSProperties} aria-hidden>
                <img className={styles.stunt} src={STUNTS[stunt]} alt="" draggable={false} />
              </span>
            ))}
          <span
            ref={figureRef}
            className={styles.figure}
            data-pose={stunt ?? pose}
            data-stunt={stunt ?? undefined}
            data-laugh={laughing > 0 || undefined}
          >
            <span className={styles.breath}>
              {(Object.keys(POSES) as Pose[]).map((p) => (
                <img
                  key={p}
                  className={styles.frame}
                  src={POSES[p]}
                  alt=""
                  draggable={false}
                  data-on={(!stunt && p === pose) || undefined}
                />
              ))}
              {(Object.keys(STUNTS) as Stunt[]).map((s) => (
                <img
                  key={s}
                  className={styles.stunt}
                  src={STUNTS[s]}
                  alt=""
                  draggable={false}
                  data-on={s === stunt || undefined}
                />
              ))}
              {(Object.keys(SCREENS) as Pose[]).map((p) => (
                <span key={p} className={styles.fx} data-on={(!stunt && p === pose) || undefined}>
                  {TAPS[p]?.map((clipPath) => (
                    <img key={clipPath} className={styles.tap} src={POSES[p]} alt="" draggable={false} style={{ clipPath }} />
                  ))}
                  <span className={styles.sheen} style={maskOf(SCREENS[p]!)} />
                  <span className={styles.glow} style={maskOf(POSES[p])} />
                </span>
              ))}
              <svg className={styles.eyes} viewBox="0 0 253 360" data-on={(!stunt && LOOKING.includes(pose)) || undefined} aria-hidden>
                <defs>
                  <clipPath id="pet-eye-l">
                    <ellipse cx="107.4" cy="95.6" rx="9.9" ry="10.2" />
                  </clipPath>
                  <clipPath id="pet-eye-r">
                    <ellipse cx="157" cy="94.3" rx="12" ry="9.6" />
                  </clipPath>
                </defs>
                <ellipse className={styles.sclera} cx="107.4" cy="95.6" rx="9.9" ry="10.2" />
                <ellipse className={styles.sclera} cx="157" cy="94.3" rx="12" ry="9.6" />
                <g clipPath="url(#pet-eye-l)">
                  <g className={styles.pupils}>
                    <ellipse className={styles.pupil} cx="108.4" cy="96" rx="6.6" ry="7.6" />
                    <circle className={styles.glint} cx="105.4" cy="93.2" r="1.9" />
                  </g>
                </g>
                <g clipPath="url(#pet-eye-r)">
                  <g className={styles.pupils}>
                    <ellipse className={styles.pupil} cx="156.8" cy="94.4" rx="6.8" ry="7.6" />
                    <circle className={styles.glint} cx="153.6" cy="91.6" r="1.9" />
                  </g>
                </g>
              </svg>
              <svg
                className={styles.eyes}
                viewBox="0 0 253 360"
                data-on={(!stunt && SITTING.includes(pose)) || undefined}
                aria-hidden
              >
                <defs>
                  <clipPath id="pet-read-l">
                    <ellipse cx="109.6" cy="109.6" rx="8.4" ry="8.4" />
                  </clipPath>
                  <clipPath id="pet-read-r">
                    <ellipse cx="151" cy="106" rx="11.8" ry="8.9" />
                  </clipPath>
                </defs>
                <ellipse className={styles.sclera} cx="109.6" cy="109.6" rx="8.4" ry="8.4" />
                <ellipse className={styles.sclera} cx="151" cy="106" rx="11.8" ry="8.9" />
                <g clipPath="url(#pet-read-l)">
                  <g className={styles.reading}>
                    <ellipse className={styles.pupil} cx="110" cy="110.5" rx="5.2" ry="6" />
                    <circle className={styles.glint} cx="107.6" cy="108" r="1.6" />
                  </g>
                </g>
                <g clipPath="url(#pet-read-r)">
                  <g className={styles.reading}>
                    <ellipse className={styles.pupil} cx="148.5" cy="108" rx="5.8" ry="6.2" />
                    <circle className={styles.glint} cx="145.8" cy="105.6" r="1.7" />
                  </g>
                </g>
              </svg>
              <img className={styles.blink} src={blink} alt="" draggable={false} />
            <svg className={styles.laughFace} viewBox="0 0 253 360" aria-hidden>
              <defs>
                <filter id="pet-soft" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="0.9" />
                </filter>
                <clipPath id="pet-mouth">
                  <path d="M113 119 Q135 125 157 115 Q153 141 135 144 Q117 142 113 119 Z" />
                </clipPath>
              </defs>
              <g filter="url(#pet-soft)" fill="#d59470">
                <ellipse cx="107" cy="96" rx="15.5" ry="15" />
                <ellipse cx="157.5" cy="94" rx="17.5" ry="14.5" />
                <ellipse cx="107" cy="96" rx="13" ry="12.5" />
                <ellipse cx="157.5" cy="94" rx="15" ry="12" />
                <ellipse cx="134" cy="128" rx="25" ry="11" />
              </g>
              <g fill="none" stroke="#141010" strokeWidth="3.4" strokeLinecap="round">
                <path d="M97 100 Q107 86 118 99" />
                <path d="M145 98 Q157 84 170 96" />
              </g>
              <path d="M113 119 Q135 125 157 115 Q153 141 135 144 Q117 142 113 119 Z" fill="#4a1414" />
              <g clipPath="url(#pet-mouth)">
                <path d="M112 117 Q135 124 158 113 L158 124 Q135 131 112 126 Z" fill="#fff" />
                <ellipse cx="136" cy="144" rx="13" ry="8" fill="#e0606a" />
              </g>
              <path d="M113 119 Q135 125 157 115 Q153 141 135 144 Q117 142 113 119 Z" fill="none" stroke="#141010" strokeWidth="2.2" strokeLinejoin="round" />
            </svg>
              <svg className={styles.fxSvg} viewBox="0 0 253 360" aria-hidden>
                <g className={styles.steam}>
                  <path d="M100 128 c-5 -4 5 -7 0 -11 c-5 -4 5 -7 0 -11" />
                  <path d="M109 125 c-5 -4 5 -7 0 -11 c-5 -4 5 -7 0 -11" />
                  <path d="M118 127 c-5 -4 5 -7 0 -11 c-5 -4 5 -7 0 -11" />
                  <path d="M127 128 c-5 -4 5 -7 0 -11 c-5 -4 5 -7 0 -11" />
                </g>
                <g className={styles.motion}>
                  <path d="M4 128 q-7 12 -2 26" />
                  <path d="M-5 132 q-6 10 -2 20" />
                  <path d="M62 126 q7 12 2 26" />
                </g>
                <g className={styles.thought}>
                  <circle cx="224" cy="62" r="3" />
                  <circle cx="234" cy="46" r="4.5" />
                  <circle cx="247" cy="26" r="6.5" />
                </g>
              </svg>
            </span>
          </span>
          {laughing > 0 && (
            <span key={laughing} className={styles.laugh} aria-hidden>
              {laughBits.map((style, i) => (
                <i key={i} style={style}>
                  {t.pet.laugh}
                </i>
              ))}
            </span>
          )}
          {stunt === 'landed' && (
            <span className={styles.dizzy} aria-hidden>
              {[0, 1, 2].map((i) => (
                <svg key={i} className={styles.star} viewBox="-12 -12 24 24" style={{ '--i': i } as CSSProperties}>
                  <path d="M0 -10 L2.9 -3.6 L9.5 -3.1 L4.5 1.4 L5.9 8.1 L0 4.6 L-5.9 8.1 L-4.5 1.4 L-9.5 -3.1 L-2.9 -3.6 Z" />
                </svg>
              ))}
            </span>
          )}
          <span className={styles.zzz} aria-hidden>
            <i>z</i>
            <i>z</i>
            <i>z</i>
          </span>
        </span>
      </button>
    </div>
  )
}
