import face from '../../assets/pet/face.webp'
import { setPetEnabled, usePetEnabled } from '../pet/petStore'
import { useI18n } from '../../i18n/useI18n'
import styles from './Controls.module.css'

export function PetToggle() {
  const enabled = usePetEnabled()
  const { t } = useI18n()
  const label = enabled ? t.ui.petOff : t.ui.petOn

  return (
    <button
      type="button"
      className={styles.round}
      data-off={!enabled || undefined}
      onClick={() => setPetEnabled(!enabled)}
      aria-pressed={enabled}
      aria-label={label}
      title={label}
    >
      <img className={styles.face} src={face} alt="" draggable={false} />
    </button>
  )
}
