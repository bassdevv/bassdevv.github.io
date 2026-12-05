import type { CSSProperties, ReactNode } from 'react'
import styles from './Controls.module.css'

export interface SegmentedOption<T extends string> {
  value: T
  label: ReactNode
  title: string
}

/** Pill-style group of buttons: the chosen one is highlighted by a sliding indicator. */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: SegmentedOption<T>[]
  value: T
  onChange: (value: T) => void
  label: string
}) {
  const index = Math.max(0, options.findIndex((o) => o.value === value))

  return (
    <div
      className={styles.segmented}
      role="group"
      aria-label={label}
      style={{ '--i': index, '--n': options.length } as CSSProperties}
    >
      {options.map((o) => {
        const on = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={on}
            aria-label={o.title}
            title={o.title}
            onClick={() => !on && onChange(o.value)}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
