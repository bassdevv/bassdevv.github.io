import { useI18n } from '../../i18n/useI18n'
import styles from './Brand.module.css'

export function BdMark() {
  return (
    <span className={styles.letters}>
      b<span data-accent>d</span>
    </span>
  )
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={[styles.wordmark, className].filter(Boolean).join(' ')} aria-hidden>
      <span className={styles.punct}>&lt;</span>bass<span className={styles.punct}>/</span>
      <span className={styles.accent}>devv</span>
      <span className={styles.punct}>&gt;</span>
    </span>
  )
}

export function BrandLink({
  className,
  textClassName,
  withText = false,
}: {
  className?: string
  textClassName?: string
  withText?: boolean
}) {
  const { t } = useI18n()
  return (
    <a href="#about" className={[styles.link, className].filter(Boolean).join(' ')} aria-label={t.brand.name}>
      <span className={styles.mark} aria-hidden>
        <BdMark />
      </span>
      {withText && (
        <span className={[styles.text, textClassName].filter(Boolean).join(' ')}>
          <Wordmark />
          <small className={styles.tagline}>{t.brand.tagline}</small>
        </span>
      )}
    </a>
  )
}
