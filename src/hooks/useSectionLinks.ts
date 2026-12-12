import { useEffect } from 'react'
import { sectionFromUrl } from '../config/sections'

export function useSectionLinks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const link = (e.target as Element).closest('a')
      if (!link || link.target || link.origin !== location.origin) return

      const url = new URL(link.href)
      const id = url.hash.slice(1) || sectionFromUrl(url)
      const el = id ? document.getElementById(id) : null
      if (!el) return

      e.preventDefault()
      el.scrollIntoView()
      if (link.hash) {
        if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
        el.focus({ preventScroll: true })
      }
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
}
