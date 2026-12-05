import { useEffect, useMemo, useState } from 'react'

export function useClock(timeZone: string, locale: string) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15000)
    return () => window.clearInterval(id)
  }, [])

  const formatter = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone,
        timeZoneName: 'shortOffset',
      }),
    [timeZone, locale],
  )

  return formatter.format(now)
}
