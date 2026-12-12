import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { sectionHref } from '../../config/sections'
import { SITE } from '../../config/site'
import { useI18n } from '../../i18n/useI18n'
import styles from './Footer.module.css'

export function Footer() {
  const { t } = useI18n()
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer} data-spy="contact">
      <div className={styles.top} data-pet-ground>
        <div className={styles.intro}>
          <p className={styles.prompt}>{t.footer.prompt}</p>
          <p className={styles.headline}>
            {t.footer.headline} <em className={styles.mark}>{t.footer.headlineMark}</em>
          </p>
          <a href={sectionHref('contact')} className={styles.cta}>
            {t.footer.cta}
            <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>

      </div>

      <div className={styles.bottom}>
        <span>
          © {year} {t.brand.name}
        </span>
        <span className={styles.built}>
          {t.footer.built} <code>React + Vite</code>
        </span>
        <span className={styles.version}>{SITE.version}</span>
        <a href="/" className={styles.topLink}>
          <ArrowUp size={14} aria-hidden />
          {t.footer.top}
        </a>
      </div>
    </footer>
  )
}
