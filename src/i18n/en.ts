import type { Dictionary } from './es'

export const en: Dictionary = {
  title: 'Bastián Pérez — Portfolio',
  brand: {
    name: 'Bastián Pérez',
    tagline: 'Software developer',
  },
  sections: {
    about: 'About me',
    education: 'Education',
    stack: 'Tech stack',
    experience: 'Experience',
    portfolio: 'Portfolio',
    services: 'Services',
    process: 'How I work',
    contact: 'Contact',
  },
  groups: {
    profile: 'Profile',
    path: 'Stack',
    work: 'Work',
    connect: 'Connect',
  },
  ui: {
    skip: 'Skip to content',
    nav: 'Main navigation',
    subnav: 'Group sections',
    groupsNav: 'Section groups',
    language: 'Switch language',
    settings: 'Settings',
    langLabel: 'Language',
    themeLabel: 'Theme',
    petLabel: 'Bastián',
    petOn: 'Show pet',
    petOff: 'Hide pet',
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
    soon: 'Under construction',
    scroll: 'Scroll',
  },
  header: {
    available: 'available',
    localTime: 'My local time',
  },
  about: {
    lead: 'I build software,',
    leadMuted: 'from understanding the problem to getting it',
    leadMark: 'running.',
    bio: [
      "My name is *Bastián Pérez Gallardo*. I'm a *Computer and Informatics Engineer* working from Santiago, Chile. I like to *create*: understand what's needed and plan before writing code. I work as a *freelancer*, mainly on websites, and I also collaborate with other teams.",
      'I work across the whole cycle, from requirements to production, choosing the tools each case calls for. I make sure the result *looks good, works well and is easy to maintain*.',
    ],
    quote: 'Every project leaves me something new; consistency does the rest.',
  },
  education: {
    kicker: 'Professional degree',
    degreeBefore: '',
    degreeMark: 'Computer and Informatics',
    degreeAfter: 'Engineering',
    school: 'Universidad Andrés Bello',
    timelineLabel: 'Years of study, from 2020 to 2023',
    status: 'Graduated',
    badgesTitle: 'Badges earned',
    verify: 'verify on Credly',
    prev: 'Previous badges',
    next: 'Next badges',
    viewOnCredly: 'View on Credly',
    diplomaAlt: 'My Computer and Informatics Engineering diploma',
    viewDiploma: 'View diploma full size',
    close: 'Close',
  },
  stack: {
    filterLabel: 'Filter technologies',
    filters: {
      all: 'All',
      language: 'Languages',
      tool: 'Tools',
      framework: 'Frameworks',
      database: 'Databases',
      web: 'Web',
      mobile: 'Mobile',
      desktop: 'Desktop',
    },
    notes: {
      html5: 'The foundation of every web project: I use it to structure the content of all my sites and pages.',
      css3: 'The foundation of web design: I use it to customize sites, build animations and responsive layouts.',
      javascript: 'Vanilla JavaScript: I use it to make sites interactive, manipulate the DOM, consume APIs and write scripts.',
      typescript: 'JavaScript with types: I use it in complex projects for more control and safety over data.',
      php: 'Web backend: I use it for server logic, REST API, CRUD, validation, authentication and integrations.',
      python: 'Data and automation: I use it for scripts, web scraping, computer vision, report generation and simple desktop apps.',
      c: 'Programming fundamentals: I use it to practice algorithms and data structures.',
      cplusplus: 'Fundamentals and OOP: I use it to practice algorithms, data structures and object-oriented programming.',
      java: 'Desktop applications: I use it to build programs for manipulating and visualizing data.',
      vba: 'Excel automation: I use it to write macros, process spreadsheets and generate forms from data tables and templates.',
      dart: 'Cross-platform apps: I use it with Flutter to build the frontend of mobile apps.',
      react: 'Web interfaces: I use it to build responsive, reactive websites.',
      nextdotjs: 'Full-stack development: I use it to build responsive, reactive websites with their own built-in backend.',
      express: 'Web backend: I use it with Node to build server logic and REST APIs.',
      laravel: 'Full-stack development: I use it to build complete web applications, from the backend to Blade views.',
      tailwindcss: 'Utility-first styling: I use it to customize sites, build animations and responsive layouts without complex CSS files.',
      flutter: 'Cross-platform mobile apps: I use it to build the frontend of Android and iOS apps.',
      mysql: 'Relational databases: I use it to store and manage data for my sites, APIs and applications.',
      mariadb: 'Relational databases: I use it to store and manage data for my sites, APIs and applications.',
      mongodb: 'NoSQL databases: I use it to store and manage data without a fixed schema.',
      supabase: 'Backend as a service: I use it for the database, authentication with multiple providers and file storage.',
      isar: 'Local database: I use it to store offline data in my mobile apps.',
      nodedotjs: 'JavaScript on the server: I use it with Express to build the backend of my applications.',
      docker: 'Containers: I use it to set up development environments and deploy applications.',
      aws: 'Cloud services: I use it for servers (EC2), storage (S3), functions (Lambda), databases and load balancing.',
      git: 'Version control: I use it with GitHub in all my projects to manage changes, branches and collaboration.',
      github: 'Collaborative work: I use it to host my projects, work as a team through pull requests and automate with Actions.',
      wordpress: 'Content management: I use it to build simple sites and e‑commerce stores.',
    } as Record<string, string>,
  },
  services: {
    listLabel: 'Services I offer',
    items: [
      {
        id: 'web',
        name: 'Web development',
        points: [
          'Landing pages and business websites',
          'Online stores and catalogs',
          'Custom web systems',
          'Interactive maps',
        ],
      },
      {
        id: 'mobile',
        name: 'Mobile apps',
        points: [
          'Cross-platform apps for Android and iOS',
          'Mobile versions of existing websites and systems',
        ],
      },
      {
        id: 'desktop',
        name: 'Desktop software',
        points: [
          'Cross-platform desktop applications',
          'Management systems',
          'Custom tools',
        ],
      },
      {
        id: 'api',
        name: 'APIs and data integration',
        points: [
          'Custom REST APIs',
          'Connecting systems',
          'Integration with external services',
          'Unifying data from different sources',
        ],
      },
      {
        id: 'automation',
        name: 'Automation and web scraping',
        points: [
          'Automating repetitive tasks',
          'Extracting data from websites',
          'Automated report generation',
        ],
      },
      {
        id: 'database',
        name: 'Databases',
        points: [
          'Relational and NoSQL database design',
          'Query optimization',
          'Data cleanup and restructuring',
          'Migrating Excel spreadsheets to databases',
        ],
      },
      {
        id: 'deploy',
        name: 'Deployment and production',
        points: [
          'Deploying to shared hosting, VPS and the cloud',
          'Domain, email and SSL setup',
          'Automated deployment (CI/CD)',
          'Cloud migration',
          'Publishing on Google Play and the App Store',
        ],
      },
      {
        id: 'backups',
        name: 'Backups and migrations',
        points: [
          'Automated backups',
          'Data restoration',
          'Data migration between systems and versions',
        ],
      },
    ],
  },
  process: {
    listLabel: 'Software development life cycle phases',
    phaseLabel: 'Phase',
    activities: 'Activities',
    deliverables: 'Deliverables',
    loop: 'Every improvement goes back to planning',
    practicesTitle: 'Best practices',
    practices: [
      {
        id: 'clean',
        title: 'Clean code',
        text: 'SOLID, DRY and KISS principles, descriptive names and single-responsibility functions.',
      },
      {
        id: 'architecture',
        title: 'Clean architecture',
        text: 'Dependency inversion and layered separation for decoupled, testable code.',
      },
      {
        id: 'git',
        title: 'Version control',
        text: 'Git with branches and pull requests for every change, keeping a clean, traceable history.',
      },
      {
        id: 'ci',
        title: 'Continuous integration',
        text: 'GitHub Actions pipelines that run build, lint and tests on every push.',
      },
      {
        id: 'responsive',
        title: 'Responsive design',
        text: 'Interfaces that adapt to any screen size, from phone to desktop.',
      },
      {
        id: 'a11y',
        title: 'Accessibility',
        text: 'Sites everyone can use, including people who browse with a keyboard or screen reader, when required.',
      },
      {
        id: 'security',
        title: 'Security',
        text: 'Input validation on client and server, environment variables for credentials and HTTPS.',
      },
      {
        id: 'performance',
        title: 'Performance and SEO',
        text: 'Optimized loading, lightweight images and metadata so search engines index every page properly.',
      },
    ],
    prev: 'Previous phase',
    next: 'Next phase',
    phases: [
      {
        id: 'plan',
        name: 'Planning',
        activities: [
          'Project goal and scope',
          'Feature prioritization',
          'Time estimation',
          'Risk identification',
        ],
        deliverables: ['Project plan'],
        details: {
          'Project goal and scope':
            "Define what will be built, what it's for and what's left out of this stage, so the project doesn't grow out of control halfway through.",
          'Feature prioritization':
            'Order features by importance, so the essentials are ready first and nice-to-haves are added later without putting the delivery at risk.',
          'Time estimation':
            'Work out how long each part of the work takes to build a realistic schedule and know in advance when each step will be ready.',
          'Risk identification':
            'Anticipate what could delay or complicate the project, such as relying on external services or pending content, and decide how to handle it.',
          'Project plan':
            'A document that brings together goal, scope, priorities, timing and risks, and serves as a guide throughout development.',
        } as Record<string, string>,
      },
      {
        id: 'requirements',
        name: 'Requirements analysis',
        activities: [
          'Requirements gathering',
          'Requirements validation',
        ],
        deliverables: ['Software requirements specification (SRS)'],
        details: {
          'Requirements gathering':
            'Detailing what the system must do, feature by feature, based on the defined scope.',
          'Requirements validation':
            "A joint review of what's written, to confirm it's what's really needed before moving on to design.",
          'Software requirements specification (SRS)':
            'A document with the functional and non-functional requirements, agreed by both sides before design.',
        } as Record<string, string>,
      },
      {
        id: 'design',
        name: 'Design',
        activities: ['Data modeling', 'Architecture design', 'Interface prototype'],
        deliverables: ['Software design document (SDD)'],
        details: {
          'Data modeling': 'Defining what information the system stores and how it relates.',
          'Architecture design': 'Defining the parts of the system and how they connect, represented with UML diagrams.',
          'Interface prototype': 'Sketches of each screen and a prototype to review the flow before building it.',
          'Software design document (SDD)':
            'Brings together the data model, the UML diagrams and the interface prototype in a single document.',
        } as Record<string, string>,
      },
      {
        id: 'build',
        name: 'Implementation',
        activities: [
          'Feature development',
          'Progress reviews',
        ],
        deliverables: [] as string[],
        details: {
          'Feature development':
            'Building each feature according to the design, with version control in Git to keep a clean history of changes.',
          'Progress reviews':
            'Working progress reviewed during development, to confirm the project is heading in the right direction.',
        } as Record<string, string>,
      },
      {
        id: 'testing',
        name: 'Testing',
        activities: [
          'Unit, integration and end-to-end tests',
          'Acceptance testing',
        ],
        deliverables: ['Test report'],
        details: {
          'Unit, integration and end-to-end tests':
            'Each part on its own, the parts connected together and the whole system working.',
          'Acceptance testing': 'Reviewing with the client that the system meets what was agreed in the requirements.',
          'Test report': 'What was tested, how and with what result.',
        } as Record<string, string>,
      },
      {
        id: 'deploy',
        name: 'Deployment and handover',
        activities: [
          'Production release',
          'Handover of access and credentials',
        ],
        deliverables: ['Production system', 'Source code', 'Technical documentation', 'User manual'],
        details: {
          'Production release': 'Publishing the system on the right infrastructure for the project (hosting, VPS or cloud), with domain and secure connection set up.',
          'Handover of access and credentials':
            'Handing over access to the hosting, domain and services used in the project.',
          'Production system': 'The system published and running at its final address.',
          'Technical documentation': 'How the system is built and how to install, configure and maintain it.',
          'User manual': 'A step-by-step guide to using the system day to day, when the project requires it.',
          'Source code':
            'All the code with its change history, plus the compiled build when the project requires it, as a .zip including the .git folder or via repository transfer if requested.',
        } as Record<string, string>,
      },
      {
        id: 'maintenance',
        name: 'Maintenance',
        activities: ['Support for a period', 'Bug fixes', 'Improvements and updates', 'Backups'],
        deliverables: ['New versions'],
        details: {
          'Support for a period': 'Support after delivery, for the agreed time, to answer questions or fix issues.',
          'Bug fixes': 'Fixing the issues that show up with real use of the system.',
          'Improvements and updates': 'New features and dependency updates to keep the system secure and current.',
          Backups: 'Regular copies of the data, to recover it if something goes wrong.',
          'New versions': 'Each change is delivered as a new version, with its code and a summary of what changed.',
        } as Record<string, string>,
      },
    ],
  },
  pet: {
    label: 'Bastián, click to hear something',
    hello: "Hi! I'm Bastián. 😁",
    lines: [
      'Check out my tech stack. 👀',
      'Got a project? Write to me. 📩',
      'Hello World! 🌍',
      'Works on my machine. 😅',
      'Ignore me and I fall asleep. 😴',
      'Thanks for stopping by. 🙌',
    ],
    tickle: 'That tickles! 🤣',
    laugh: 'ha',
  },
  footer: {
    prompt: 'Got a project in mind?',
    headline: "Let's build",
    headlineMark: 'something together.',
    cta: 'Go to contact',
    built: 'Built with',
    top: 'Back to top',
    links: {
      github: 'GitHub',
      linkedin: 'LinkedIn',
      email: 'Email',
    },
  },
}
