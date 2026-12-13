import { X } from 'lucide-react'
import { useRef, type CSSProperties } from 'react'
import diplomaLarge from '../assets/education/diploma-1200.webp'
import diplomaFull from '../assets/education/diploma-2000.webp'
import diplomaSmall from '../assets/education/diploma-700.webp'
import unab from '../assets/education/unab.webp'
import { Section } from '../components/Section'
import { useI18n } from '../i18n/useI18n'
import { BadgeCarousel } from './BadgeCarousel'
import styles from './Education.module.css'

const FROM = 2020
const TO = 2023
const YEARS = Array.from({ length: TO - FROM + 1 }, (_, i) => FROM + i)

export function Education() {
  const { t } = useI18n()
  const e = t.education
  const dialogRef = useRef<HTMLDialogElement>(null)

  return (
    <Section id="education">
      <div className={styles.top}>
        <div className={styles.info}>
          <p className={styles.kicker}>{e.kicker}</p>
          <h3 className={styles.degree}>
            {e.degreeBefore && `${e.degreeBefore} `}
            <em className={styles.mark}>{e.degreeMark}</em>
            {e.degreeAfter && ` ${e.degreeAfter}`}
          </h3>
          <p className={styles.school}>
            <img className={styles.logo} src={unab} alt="" aria-hidden width={40} height={40} />
            {e.school}
          </p>

          <div
            className={styles.track}
            role="img"
            aria-label={e.timelineLabel}
            style={{ '--years': YEARS.length } as CSSProperties}
          >
            <span className={styles.rail} aria-hidden>
              <span className={styles.fill} />
            </span>
            <ol className={styles.ticks} aria-hidden>
              {YEARS.map((year) => (
                <li key={year} className={styles.tick}>
                  {year}
                </li>
              ))}
            </ol>
            <span className={styles.end}>
              <span className={styles.dot} aria-hidden />
              {e.status}
            </span>
          </div>
        </div>

        <button
          type="button"
          className={styles.thumb}
          aria-label={e.viewDiploma}
          aria-haspopup="dialog"
          onClick={() => dialogRef.current?.showModal()}
        >
          <span className={styles.framed}>
            <span className={styles.mat}>
              <img className={styles.diploma} src={diplomaSmall} alt={e.diplomaAlt} loading="lazy" decoding="async" />
            </span>
          </span>
        </button>
      </div>

      <BadgeCarousel />

      <dialog
        ref={dialogRef}
        className={styles.viewer}
        aria-label={e.diplomaAlt}
        onClick={() => dialogRef.current?.close()}
      >
        <img
          className={styles.full}
          src={diplomaLarge}
          srcSet={`${diplomaLarge} 1200w, ${diplomaFull} 2000w`}
          sizes="92vw"
          alt={e.diplomaAlt}
          decoding="async"
        />
        <button type="button" className={styles.close} aria-label={e.close} autoFocus>
          <X size={18} aria-hidden />
        </button>
      </dialog>
    </Section>
  )
}
