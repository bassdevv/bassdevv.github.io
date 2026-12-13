import {
  Accessibility,
  CalendarRange,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Code,
  DraftingCompass,
  FlaskConical,
  Gauge,
  GitBranch,
  Layers,
  MonitorSmartphone,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Sparkles,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import { useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react'
import { Section } from '../components/Section'
import { useI18n } from '../i18n/useI18n'
import styles from './Process.module.css'

const ICONS: Record<string, LucideIcon> = {
  plan: CalendarRange,
  requirements: ClipboardList,
  design: DraftingCompass,
  build: Code,
  testing: FlaskConical,
  deploy: Rocket,
  maintenance: RefreshCw,
}

const PRACTICE_ICONS: Record<string, LucideIcon> = {
  clean: Sparkles,
  architecture: Layers,
  git: GitBranch,
  ci: Workflow,
  responsive: MonitorSmartphone,
  a11y: Accessibility,
  security: ShieldCheck,
  performance: Gauge,
}

const EXTENSIONS: Record<string, string[]> = {
  plan: ['pdf'],
  requirements: ['pdf'],
  design: ['pdf'],
  testing: ['pdf'],
  deploy: ['url', 'zip', 'md', 'pdf'],
  maintenance: ['zip'],
}

const pad = (n: number) => String(n).padStart(2, '0')

interface Phase {
  id: string
  name: string
  activities: string[]
  deliverables: string[]
  details?: Record<string, string>
}

interface Labels {
  activities: string
  deliverables: string
}

export function Process() {
  const { t } = useI18n()
  const p = t.process
  const phases: Phase[] = p.phases
  const count = phases.length
  const [turn, setTurn] = useState(0)
  const [open, setOpen] = useState<string | null>(phases[0].id)

  const active = ((turn % count) + count) % count
  const current = phases[active]
  const Icon = ICONS[current.id]

  const step = (delta: number) => setTurn((prev) => prev + delta)
  const goTo = (i: number) => {
    let delta = (i - active + count) % count
    if (delta > count / 2) delta -= count
    step(delta)
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      step(1)
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      step(-1)
    }
  }

  return (
    <Section id="process">
      <div className={styles.process} style={{ '--count': count, '--turn': turn } as CSSProperties}>
        <div className={styles.wheelView}>
          <div className={styles.dial}>
            <div className={styles.wheel}>
              <span className={styles.pointer} aria-hidden />

              <div className={styles.ring}>
                <svg className={styles.arc} viewBox="0 0 100 100" aria-hidden>
                  <circle className={styles.track} cx="50" cy="50" r="46" pathLength={count} />
                  <circle
                    className={styles.progress}
                    cx="50"
                    cy="50"
                    r="46"
                    pathLength={count}
                    strokeDasharray={`${active} ${count}`}
                  />
                </svg>

                <ol className={styles.nodes} aria-label={p.listLabel} onKeyDown={onKeyDown}>
                  {phases.map((phase, i) => (
                    <li
                      key={phase.id}
                      className={styles.node}
                      style={{ '--i': i } as CSSProperties}
                      data-done={i < active || undefined}
                      data-active={i === active || undefined}
                    >
                      <button
                        type="button"
                        className={styles.knob}
                        aria-label={`${pad(i + 1)} ${phase.name}`}
                        aria-current={i === active ? 'step' : undefined}
                        onClick={() => goTo(i)}
                      >
                        {pad(i + 1)}
                      </button>
                      <span className={styles.tip} aria-hidden>
                        {phase.name}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className={styles.hub} aria-hidden>
                {Icon && <Icon key={current.id} className={styles.hubIcon} strokeWidth={1.25} />}
                <span className={styles.hubCount}>
                  {pad(active + 1)} <span>/ {pad(count)}</span>
                </span>
              </div>
            </div>

            <div className={styles.controls}>
              <button type="button" className={styles.control} aria-label={p.prev} onClick={() => step(-1)}>
                <ChevronLeft size={18} aria-hidden />
              </button>
              <p className={styles.loop}>{p.loop}</p>
              <button type="button" className={styles.control} aria-label={p.next} onClick={() => step(1)}>
                <ChevronRight size={18} aria-hidden />
              </button>
            </div>
          </div>

          <div key={current.id} className={styles.panel} aria-live="polite">
            <p className={styles.panelMeta}>
              {p.phaseLabel} {pad(active + 1)} / {pad(count)}
            </p>
            <h3 className={styles.panelName}>{current.name}</h3>
            <Detail phase={current} labels={p} />
          </div>
        </div>

        <ol className={styles.accordion} aria-label={p.listLabel}>
          {phases.map((phase, i) => {
            const expanded = phase.id === open
            const PhaseIcon = ICONS[phase.id]
            return (
              <li key={phase.id} className={styles.entry}>
                <button
                  type="button"
                  className={styles.entryHead}
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? null : phase.id)}
                >
                  <span className={styles.entryNum}>{pad(i + 1)}</span>
                  {PhaseIcon && <PhaseIcon className={styles.entryIcon} size={20} strokeWidth={1.5} aria-hidden />}
                  <span className={styles.entryName}>{phase.name}</span>
                  <ChevronDown className={styles.chevron} size={18} aria-hidden />
                </button>
                <div className={styles.fold} data-open={expanded || undefined}>
                  <div className={styles.foldInner}>
                    <Detail phase={phase} labels={p} />
                  </div>
                </div>
              </li>
            )
          })}
        </ol>

        <div className={styles.practices}>
          <p className={styles.label}>{p.practicesTitle}</p>
          <ul className={styles.practiceList}>
            {p.practices.map((item, i) => {
              const Icon = PRACTICE_ICONS[item.id]
              return (
                <li key={item.id} className={styles.practice}>
                  <span className={styles.practiceTop}>
                    <span className={styles.practiceIcon} aria-hidden>
                      {Icon && <Icon size={15} strokeWidth={1.75} />}
                    </span>
                    <span className={styles.practiceIndex} aria-hidden>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </span>
                  <h3 className={styles.practiceTitle}>{item.title}</h3>
                  <p className={styles.practiceText}>{item.text}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </Section>
  )
}

function Detail({ phase, labels }: { phase: Phase; labels: Labels }) {
  const [open, setOpen] = useState<string | null>(null)
  const toggle = (item: string) => setOpen((prev) => (prev === item ? null : item))

  return (
    <div className={styles.detail}>
      <div>
        <p className={styles.label}>{labels.activities}</p>
        <ul className={styles.points}>
          {phase.activities.map((item) => {
            const note = phase.details?.[item]
            return (
              <li key={item}>
                {note ? (
                  <Expandable text={item} note={note} open={open === item} onToggle={() => toggle(item)} />
                ) : (
                  item
                )}
              </li>
            )
          })}
        </ul>
      </div>
      {phase.deliverables.length > 0 && (
        <div>
          <p className={styles.label}>{labels.deliverables}</p>
          <ul className={styles.files}>
            {phase.deliverables.map((item, i) => {
              const note = phase.details?.[item]
              const ext = EXTENSIONS[phase.id]?.[i]
              const icon = (
                <span className={styles.sheet} aria-hidden>
                  <span className={styles.page} />
                  {ext && <span className={styles.ext}>.{ext}</span>}
                </span>
              )
              return (
                <li key={item}>
                  {note ? (
                    <button
                      type="button"
                      className={styles.tile}
                      aria-expanded={open === item}
                      onClick={() => toggle(item)}
                    >
                      {icon}
                      <span className={styles.tileName}>
                        {item}
                        <ChevronDown size={13} strokeWidth={2} aria-hidden className={styles.caret} />
                      </span>
                    </button>
                  ) : (
                    <div className={styles.tile}>
                      {icon}
                      <span className={styles.tileName}>{item}</span>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
          {phase.deliverables.map((item) => {
            const note = phase.details?.[item]
            if (!note) return null
            return (
              <div key={item} className={styles.noteFold} data-open={open === item || undefined}>
                <p className={styles.note}>{note}</p>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

interface ExpandableProps {
  text: ReactNode
  note: string
  open: boolean
  onToggle: () => void
}

function Expandable({ text, note, open, onToggle }: ExpandableProps) {
  return (
    <>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        onClick={onToggle}
      >
        {text}
        <ChevronDown size={14} strokeWidth={2} aria-hidden className={styles.caret} />
      </button>
      <div className={styles.noteFold} data-open={open || undefined}>
        <p className={styles.note}>{note}</p>
      </div>
    </>
  )
}
