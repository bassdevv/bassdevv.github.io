import {
  Cable,
  ChevronDown,
  CloudUpload,
  Database,
  DatabaseBackup,
  DraftingCompass,
  Globe,
  Map,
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
  api: Cable,
  automation: Workflow,
  gis: Map,
  database: Database,
  architecture: DraftingCompass,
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
                  {item.name}
                  <ChevronDown className={styles.chevron} size={18} aria-hidden />
                </button>
                <div className={styles.fold} data-open={open || undefined}>
                  <div className={styles.foldInner}>
                    {Icon && <Icon className={styles.foldIcon} size={40} strokeWidth={1} aria-hidden />}
                    <p className={styles.foldText}>{item.description}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        <div key={current.id} className={styles.panel} aria-live="polite">
          {CurrentIcon && <CurrentIcon className={styles.panelIcon} strokeWidth={0.75} aria-hidden />}
          <h3 className={styles.panelName}>{current.name}</h3>
          <p className={styles.panelText}>{current.description}</p>
        </div>
      </div>
    </Section>
  )
}
