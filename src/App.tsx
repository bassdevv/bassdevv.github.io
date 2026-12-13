import type { ComponentType } from 'react'
import { CursorGrid } from './components/cursor-grid/CursorGrid'
import { Footer } from './components/layout/Footer'
import { TopBar } from './components/layout/TopBar'
import { BottomNav } from './components/nav/BottomNav'
import { Pet } from './components/pet/Pet'
import { Sidebar } from './components/nav/Sidebar'
import { SubNav } from './components/nav/SubNav'
import { useActiveSection } from './hooks/useActiveSection'
import { useSectionLinks } from './hooks/useSectionLinks'
import { SECTION_IDS, type SectionId } from './config/sections'
import { useI18n } from './i18n/useI18n'
import { AboutMe } from './sections/AboutMe'
import { Contact } from './sections/Contact'
import { Education } from './sections/Education'
import { Experience } from './sections/Experience'
import { Portfolio } from './sections/Portfolio'
import { Services } from './sections/Services'
import { Process } from './sections/Process'
import { TechStack } from './sections/TechStack'
import styles from './App.module.css'

const VIEWS: Record<SectionId, ComponentType> = {
  about: AboutMe,
  education: Education,
  stack: TechStack,
  experience: Experience,
  portfolio: Portfolio,
  services: Services,
  process: Process,
  contact: Contact,
}

export default function App() {
  const { t } = useI18n()
  const active = useActiveSection()
  useSectionLinks()

  return (
    <>
      <a href="#main" className={styles.skip}>
        {t.ui.skip}
      </a>
      <Sidebar active={active} />
      <TopBar active={active} />
      <SubNav active={active} />
      <div className={styles.content}>
        <main id="main">
          {SECTION_IDS.map((id) => {
            const View = VIEWS[id]
            return <View key={id} />
          })}
        </main>
        <Footer />
        <CursorGrid />
      </div>
      <Pet active={active} />
      <BottomNav active={active} />
    </>
  )
}
