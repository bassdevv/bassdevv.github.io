export type TechCategory = 'language' | 'tool' | 'framework' | 'database' | 'web' | 'mobile' | 'desktop'

export const TECH_FILTERS = ['all', 'language', 'tool', 'framework', 'database', 'web', 'mobile', 'desktop'] as const
export type TechFilter = (typeof TECH_FILTERS)[number]

export interface Tech {
  name: string
  icon: string
  categories: TechCategory[]
}

export const TECH: Tech[] = [
  { name: 'HTML5', icon: 'html5', categories: ['web'] },
  { name: 'CSS3', icon: 'css3', categories: ['web'] },
  { name: 'JavaScript', icon: 'javascript', categories: ['language', 'web'] },
  { name: 'TypeScript', icon: 'typescript', categories: ['language', 'web'] },
  { name: 'PHP', icon: 'php', categories: ['language', 'web'] },
  { name: 'Python', icon: 'python', categories: ['language'] },
  { name: 'C', icon: 'c', categories: ['language'] },
  { name: 'C++', icon: 'cplusplus', categories: ['language'] },
  { name: 'Java', icon: 'java', categories: ['language', 'desktop'] },
  { name: 'VBA', icon: 'vba', categories: ['language'] },
  { name: 'Dart', icon: 'dart', categories: ['language', 'mobile'] },

  { name: 'React', icon: 'react', categories: ['web'] },

  { name: 'Next.js', icon: 'nextdotjs', categories: ['framework', 'web'] },
  { name: 'Express', icon: 'express', categories: ['framework', 'web'] },
  { name: 'Laravel', icon: 'laravel', categories: ['framework', 'web'] },
  { name: 'Flutter', icon: 'flutter', categories: ['framework', 'mobile'] },
  { name: 'TailwindCSS', icon: 'tailwindcss', categories: ['framework', 'web'] },

  { name: 'MySQL', icon: 'mysql', categories: ['database'] },
  { name: 'MariaDB', icon: 'mariadb', categories: ['database'] },
  { name: 'MongoDB', icon: 'mongodb', categories: ['database'] },
  { name: 'Supabase', icon: 'supabase', categories: ['database'] },
  { name: 'Isar', icon: 'isar', categories: ['database', 'mobile'] },

  { name: 'Node.js', icon: 'nodedotjs', categories: ['tool'] },
  { name: 'Docker', icon: 'docker', categories: ['tool'] },
  { name: 'AWS', icon: 'aws', categories: ['tool'] },
  { name: 'Git', icon: 'git', categories: ['tool'] },
  { name: 'GitHub', icon: 'github', categories: ['tool'] },
  { name: 'WordPress', icon: 'wordpress', categories: ['tool', 'web'] },
]
