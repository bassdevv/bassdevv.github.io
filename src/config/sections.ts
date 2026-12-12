import {
  Briefcase,
  FolderGit2,
  GraduationCap,
  Hammer,
  IdCard,
  Layers,
  Mail,
  Newspaper,
  Route,
  Send,
  User,
  Workflow,
  Wrench,
  type LucideIcon,
} from 'lucide-react'

export type SectionId =
  | 'about'
  | 'education'
  | 'stack'
  | 'experience'
  | 'portfolio'
  | 'services'
  | 'process'
  | 'updates'
  | 'contact'

export type GroupId = 'profile' | 'path' | 'work' | 'connect'

export interface SectionDef {
  id: SectionId
  slug: string
  icon: LucideIcon
  group: GroupId
}

export interface GroupDef {
  id: GroupId
  icon: LucideIcon
  sections: SectionId[]
}

export const SECTIONS: SectionDef[] = [
  { id: 'about', slug: 'about-me', icon: User, group: 'profile' },
  { id: 'education', slug: 'education', icon: GraduationCap, group: 'profile' },
  { id: 'stack', slug: 'tech-stack', icon: Layers, group: 'path' },
  { id: 'experience', slug: 'experience', icon: Briefcase, group: 'path' },
  { id: 'portfolio', slug: 'portfolio', icon: FolderGit2, group: 'work' },
  { id: 'services', slug: 'services', icon: Wrench, group: 'work' },
  { id: 'process', slug: 'how-i-work', icon: Workflow, group: 'work' },
  { id: 'updates', slug: 'updates', icon: Newspaper, group: 'connect' },
  { id: 'contact', slug: 'contact', icon: Mail, group: 'connect' },
]

export const SECTION_IDS: SectionId[] = SECTIONS.map((s) => s.id)

export const SECTION_MAP = Object.fromEntries(
  SECTIONS.map((s) => [s.id, s]),
) as Record<SectionId, SectionDef>

export const sectionHref = (id: SectionId) => (id === SECTIONS[0].id ? '/' : `/${SECTION_MAP[id].slug}/`)

export function sectionFromUrl(url: URL): SectionId | undefined {
  const hash = url.hash.slice(1)
  const byHash = SECTIONS.find((s) => s.id === hash)
  if (byHash) return byHash.id
  const slug = url.pathname.replace(/^\/+|\/+$/g, '')
  if (!slug) return SECTIONS[0].id
  return SECTIONS.find((s) => s.slug === slug)?.id
}

const groupIcons: Record<GroupId, LucideIcon> = {
  profile: IdCard,
  path: Route,
  work: Hammer,
  connect: Send,
}

export const GROUPS: GroupDef[] = (Object.keys(groupIcons) as GroupId[]).map(
  (id) => ({
    id,
    icon: groupIcons[id],
    sections: SECTIONS.filter((s) => s.group === id).map((s) => s.id),
  }),
)
