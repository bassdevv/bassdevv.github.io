import { useI18n } from '../../i18n/useI18n'
import { Segmented } from './Segmented'

export function LangToggle() {
  const { lang, setLang, t } = useI18n()

  return (
    <Segmented
      label={t.ui.language}
      value={lang}
      onChange={setLang}
      options={[
        { value: 'es', label: 'ES', title: 'Español' },
        { value: 'en', label: 'EN', title: 'English' },
      ]}
    />
  )
}
