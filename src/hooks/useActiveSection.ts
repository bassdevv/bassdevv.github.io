import { useEffect, useState } from 'react'
import { SECTION_IDS, sectionFromUrl, sectionHref, type SectionId } from '../config/sections'

export function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>(() => sectionFromUrl(new URL(location.href)) ?? SECTION_IDS[0])

  useEffect(() => {
    const initial = sectionFromUrl(new URL(location.href))
    if (initial) {
      document.getElementById(initial)?.scrollIntoView({ behavior: 'instant' })
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          setActive((el.dataset.spy ?? el.id) as SectionId)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    document.querySelectorAll('[data-spy]').forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const href = sectionHref(active)
    if (location.pathname !== href || location.hash) {
      history.replaceState(null, '', href)
    }
  }, [active])

  return active
}
