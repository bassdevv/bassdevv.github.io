import type { CSSProperties } from 'react'

const RAW = import.meta.glob<string>('../../assets/tech/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const ICONS: Record<string, string> = Object.fromEntries(
  Object.entries(RAW).map(([path, svg]) => [path.slice(path.lastIndexOf('/') + 1, -'.svg'.length), svg]),
)

const BRAND_RE = /(?:fill|stop-color)="(#[0-9a-f]{3,8})"|fill:(#[0-9a-f]{3,8})/i

const BRANDS: Record<string, CSSProperties | undefined> = Object.fromEntries(
  Object.entries(ICONS).map(([name, svg]) => {
    const m = svg.match(BRAND_RE)
    const color = m?.[1] ?? m?.[2]
    return [name, color ? ({ '--brand': color } as CSSProperties) : undefined]
  }),
)

export function TechIcon({ name, className }: { name: string; className?: string }) {
  return (
    <span
      className={className}
      style={BRANDS[name]}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: ICONS[name] ?? '' }}
    />
  )
}
