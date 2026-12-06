import face from '../../assets/pet/face.webp'
import { setPetEnabled, usePetEnabled } from '../pet/petStore'
import { useI18n } from '../../i18n/useI18n'
import styles from './Controls.module.css'
import { Segmented } from './Segmented'

export function PetSwitch() {
  const enabled = usePetEnabled()
  const { t } = useI18n()

  return (
    <Segmented
      label={t.ui.petLabel}
      value={enabled ? 'on' : 'off'}
      onChange={(v) => setPetEnabled(v === 'on')}
      options={[
        { value: 'on', label: <img className={styles.face} src={face} alt="" />, title: t.ui.petOn },
        { value: 'off', label: <img className={styles.face} src={face} alt="" data-off />, title: t.ui.petOff },
      ]}
    />
  )
}
