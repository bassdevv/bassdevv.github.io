import { useI18n } from '../../i18n/useI18n'
import styles from './Brand.module.css'

export function BpMark() {
  return (
    <span className={styles.letters}>
      B<span data-accent>P</span>
    </span>
  )
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={[styles.wordmark, className].filter(Boolean).join(' ')} aria-hidden>
      Bastián <span className={styles.accent}>Pérez</span>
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
        <BpMark />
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
