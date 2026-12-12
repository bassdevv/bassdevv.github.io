import { Briefcase, GraduationCap, User, type LucideIcon } from 'lucide-react'
import { Section } from '../components/Section'
import { useI18n } from '../i18n/useI18n'
import styles from './AboutMe.module.css'

const FACT_ICONS: Record<string, LucideIcon> = {
  name: User,
  degree: GraduationCap,
  now: Briefcase,
}

export function AboutMe() {
  const { t } = useI18n()
  const a = t.about
  const mark = a.leadMark
  const broken = Math.max(1, mark.length - 4)

  return (
    <Section id="about" hero>
      <p className={styles.lead}>
        {a.lead} <span className={styles.leadMuted}>{a.leadMuted}</span>{' '}
        <em className={styles.mark}>
          <span className={styles.srOnly}>{mark}</span>
          <span aria-hidden>
            {mark.slice(0, broken)}
            <span className={styles.broken}>{mark[broken]}</span>
            {mark.slice(broken + 1)}
          </span>
        </em>
      </p>

      <div className={styles.split}>
        <p className={styles.bio}>{a.bio}</p>

        <dl className={styles.spec} aria-label={a.factsLabel}>
          {a.facts.map((f) => {
            const Icon = FACT_ICONS[f.id]
            return (
              <div key={f.id} className={styles.row}>
                <dt className={styles.label}>
                  {Icon && <Icon size={14} strokeWidth={2} aria-hidden className={styles.icon} />}
                  {f.label}
                </dt>
                <dd className={styles.value}>{f.value}</dd>
              </div>
            )
          })}
        </dl>
      </div>
    </Section>
  )
}
