import type { ReactNode } from 'react'
import styles from './Glitch.module.css'

/**
 * Renders its children three times: the visible base plus two decorative
 * copies that glitch in bursts. Mark accent parts with `data-accent`: they
 * use the accent color in the base and the layer color in the copies.
 */
export function Glitch({
  children,
  split = false,
  className,
}: {
  children: ReactNode
  split?: boolean
  className?: string
}) {
  const cls = [styles.glitch, split && styles.split, className].filter(Boolean).join(' ')
  return (
    <span className={cls}>
      <span className={styles.base}>{children}</span>
      <span className={`${styles.layer} ${styles.layer1}`} aria-hidden>
        {children}
      </span>
      <span className={`${styles.layer} ${styles.layer2}`} aria-hidden>
        {children}
      </span>
    </span>
  )
}
