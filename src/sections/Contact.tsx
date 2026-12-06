import { ArrowUpRight, Mail } from 'lucide-react'
import type { ComponentType } from 'react'
import { Section } from '../components/Section'
import { GithubIcon, LinkedinIcon } from '../components/icons/BrandIcons'
import { SITE, type LinkId } from '../config/site'
import { useI18n } from '../i18n/useI18n'
import styles from './Contact.module.css'

const ICONS: Record<LinkId, ComponentType<{ size?: number }>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  email: Mail,
}

export function Contact() {
  const { t } = useI18n()

  return (
    <Section id="contact">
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
    </Section>
  )
}
