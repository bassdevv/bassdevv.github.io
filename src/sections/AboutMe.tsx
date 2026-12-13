import { Section } from '../components/Section'
import { useI18n } from '../i18n/useI18n'
import styles from './AboutMe.module.css'

const highlight = (text: string) =>
  text.split(/\*([^*]+)\*/).map((part, i) =>
    i % 2 ? (
      <em key={i} className={styles.highlight}>
        {part}
      </em>
    ) : (
      part
    ),
  )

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

      <div className={styles.story}>
        {a.bio.map((paragraph) => (
          <p key={paragraph} className={styles.bio}>
            {highlight(paragraph)}
          </p>
        ))}
        <blockquote className={styles.quote}>
          <p>{a.quote}</p>
        </blockquote>
      </div>
    </Section>
  )
}
