export const SITE = {
  user: 'bassdevv',
  host: 'portfolio',
  timeZone: 'America/Santiago',
  available: true,
  version: 'v0.1.0',
  links: {
    github: { href: 'https://github.com/bassdevv', handle: '@bassdevv' },
    linkedin: { href: 'https://www.linkedin.com/in/bperezg', handle: 'in/bperezg' },
    email: { href: 'mailto:bastian.perezgallardo@gmail.com', handle: 'bastian.perezgallardo@gmail.com' },
  },
} as const

export type LinkId = keyof typeof SITE.links
