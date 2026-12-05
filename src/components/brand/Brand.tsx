import { useI18n } from '../../i18n/useI18n'
import styles from './Brand.module.css'
import { Glitch } from './Glitch'

/** "bd" monogram (same as the favicon), in the wordmark's font. */
export function BdMark() {
  return (
    <span className={styles.letters}>
      b<span data-accent>d</span>
    </span>
  )
}

/** One-line wordmark: <bass/devv> */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={[styles.wordmark, className].filter(Boolean).join(' ')} aria-hidden>
      <span className={styles.punct}>&lt;</span>bass<span className={styles.punct}>/</span>
      <span className={styles.accent}>devv</span>
      <span className={styles.punct}>&gt;</span>
    </span>
  )
}

/**
 * Glitching bd mark linking to the top of the page. With `withText`, it also
 * shows the wordmark and the tagline (only the sidebar does).
 */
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
        <Glitch>
          <BdMark />
        </Glitch>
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
