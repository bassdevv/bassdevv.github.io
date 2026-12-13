import {
  Cable,
  ChevronDown,
  CloudUpload,
  Database,
  DatabaseBackup,
  Globe,
  Monitor,
  Smartphone,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import { useState } from 'react'
import { Section } from '../components/Section'
import { useI18n } from '../i18n/useI18n'
import styles from './Services.module.css'

const ICONS: Record<string, LucideIcon> = {
  web: Globe,
  mobile: Smartphone,
  desktop: Monitor,
  api: Cable,
  automation: Workflow,
  database: Database,
  deploy: CloudUpload,
  backups: DatabaseBackup,
}

const isDesktop = () => matchMedia('(min-width: 768px)').matches

export function Services() {
  const { t } = useI18n()
  const s = t.services
  const [active, setActive] = useState<string | null>(s.items[0].id)

  const current = s.items.find((item) => item.id === active) ?? s.items[0]
  const CurrentIcon = ICONS[current.id]

  const preview = (id: string) => {
    if (isDesktop()) setActive(id)
  }
  const toggle = (id: string) => setActive((prev) => (prev === id && !isDesktop() ? null : id))

  return (
    <Section id="services">
      <div className={styles.index}>
        <ul className={styles.tabs} aria-label={s.listLabel}>
          {s.items.map((item) => {
            const Icon = ICONS[item.id]
            const open = item.id === active
            return (
              <li key={item.id} className={styles.entry}>
                <button
                  type="button"
                  className={styles.tab}
                  aria-expanded={open}
                  onMouseEnter={() => preview(item.id)}
                  onFocus={() => preview(item.id)}
                  onClick={() => toggle(item.id)}
                >
                  <span className={styles.tabLabel}>
                    {Icon && <Icon className={styles.tabIcon} size={22} strokeWidth={1.5} aria-hidden />}
                    {item.name}
                  </span>
                  <ChevronDown className={styles.chevron} size={18} aria-hidden />
                </button>
                <div className={styles.fold} data-open={open || undefined}>
                  <div className={styles.foldInner}>
                    <Points items={item.points} />
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        <div key={current.id} className={styles.panel} aria-live="polite">
          {CurrentIcon && <CurrentIcon className={styles.panelIcon} strokeWidth={0.75} aria-hidden />}
          <div className={styles.panelBody}>
            <h3 className={styles.panelName}>{current.name}</h3>
            <Points items={current.points} />
          </div>
        </div>
      </div>
    </Section>
  )
}

function Points({ items }: { items?: string[] }) {
  if (!items?.length) return null
  return (
    <ul className={styles.points}>
      {items.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  )
}
