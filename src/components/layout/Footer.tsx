import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react'
import type { ComponentType } from 'react'
import { SITE, type LinkId } from '../../config/site'
import { useI18n } from '../../i18n/useI18n'
import { GithubIcon, LinkedinIcon } from '../icons/BrandIcons'
import styles from './Footer.module.css'

const ICONS: Record<LinkId, ComponentType<{ size?: number }>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  email: Mail,
}

export function Footer() {
  const { t } = useI18n()
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer} data-spy="contact">
      <div className={styles.top}>
        <div className={styles.intro}>
          <p className={styles.prompt}>
            <span aria-hidden>$</span> {t.footer.prompt}
          </p>
          <p className={styles.headline}>
            {t.footer.headline}
            <span className={styles.cursor} aria-hidden />
          </p>
          <a href="#contact" className={styles.cta}>
            {t.footer.cta}
            <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>

        <ul className={styles.links}>
          {(Object.keys(SITE.links) as LinkId[]).map((id) => {
            const link = SITE.links[id]
            const Icon = ICONS[id]
            const external = !link.href.startsWith('mailto:')
            return (
              <li key={id}>
                <a
                  href={link.href}
                  className={styles.link}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <Icon size={18} />
                  <span className={styles.linkLabel}>{t.footer.links[id]}</span>
                  <span className={styles.handle}>{link.handle}</span>
                  <ArrowUpRight className={styles.arrow} size={15} aria-hidden />
                </a>
              </li>
            )
          })}
        </ul>
      </div>

      <div className={styles.bottom}>
        <span>
          © {year} {SITE.user}
        </span>
        <span className={styles.built}>
          {t.footer.built} <code>React + Vite</code>
        </span>
        <span className={styles.version}>{SITE.version}</span>
        <a href="#about" className={styles.topLink}>
          <ArrowUp size={14} aria-hidden />
          {t.footer.top}
        </a>
      </div>
    </footer>
  )
}
