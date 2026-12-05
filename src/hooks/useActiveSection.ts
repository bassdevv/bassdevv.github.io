import { useEffect, useState } from 'react'

export function useActiveSection<T extends string>(ids: readonly T[]): T {
  const [active, setActive] = useState<T>(() => {
    const hash = location.hash.slice(1) as T
    return ids.includes(hash) ? hash : ids[0]
  })

  useEffect(() => {
    const hash = location.hash.slice(1) as T
    if (ids.includes(hash)) {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' })
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          setActive((el.dataset.spy ?? el.id) as T)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    document.querySelectorAll('[data-spy]').forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [ids])

  useEffect(() => {
    if (!location.hash && active === ids[0]) return
    if (location.hash.slice(1) !== active) {
      history.replaceState(null, '', `#${active}`)
    }
  }, [active, ids])

  return active
}
