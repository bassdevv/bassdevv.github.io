const RAW = import.meta.glob<string>('../../assets/tech/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const ICONS: Record<string, string> = Object.fromEntries(
  Object.entries(RAW).map(([path, svg]) => [path.slice(path.lastIndexOf('/') + 1, -'.svg'.length), svg]),
)

export function TechIcon({ name, className }: { name: string; className?: string }) {
  return <span className={className} aria-hidden dangerouslySetInnerHTML={{ __html: ICONS[name] ?? '' }} />
}
