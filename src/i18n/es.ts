export const es = {
  title: 'Bastián Pérez — Portafolio',
  brand: {
    name: 'Bastián Pérez',
    tagline: 'Desarrollador de software',
  },
  sections: {
    about: 'Sobre mí',
    education: 'Educación',
    stack: 'Tech stack',
    experience: 'Experiencia',
    portfolio: 'Portafolio',
    services: 'Servicios',
    process: 'Cómo trabajo',
    contact: 'Contacto',
  },
  groups: {
    profile: 'Perfil',
    path: 'Stack',
    work: 'Trabajo',
    connect: 'Conecta',
  },
  ui: {
    skip: 'Saltar al contenido',
    nav: 'Navegación principal',
    subnav: 'Secciones del grupo',
    groupsNav: 'Grupos de secciones',
    language: 'Cambiar idioma',
    settings: 'Configuración',
    langLabel: 'Idioma',
    themeLabel: 'Tema',
    petLabel: 'Bastián',
    petOn: 'Mostrar pet',
    petOff: 'Ocultar pet',
    toDark: 'Activar modo oscuro',
    toLight: 'Activar modo claro',
    soon: 'En construcción',
    scroll: 'Desliza',
  },
  header: {
    available: 'disponible',
    localTime: 'Mi hora local',
  },
  about: {
    lead: 'Construyo software,',
    leadMuted: 'desde entender el problema hasta dejarlo',
    leadMark: 'funcionando.',
    bio: [
      'Mi nombre es *Bastián Pérez Gallardo*, soy *Ingeniero en Computación e Informática* y trabajo desde Santiago, Chile. Me gusta *crear*: entender lo que se necesita y planificar antes de escribir código. Trabajo como *freelance*, principalmente en sitios web, y también colaboro con otros equipos.',
      'Me muevo por todo el ciclo, desde los requerimientos hasta producción, eligiendo las herramientas según lo que pide cada caso. Cuido que el resultado *se vea bien, funcione bien y sea fácil de mantener*.',
    ],
    quote: 'Cada proyecto me deja algo nuevo; la constancia hace el resto.',
  },
  education: {
    kicker: 'Título profesional',
    degreeBefore: 'Ingeniería en',
    degreeMark: 'Computación e Informática',
    degreeAfter: '',
    school: 'Universidad Andrés Bello',
    timelineLabel: 'Años de estudio, de 2020 a 2023',
    status: 'Titulado',
    badgesTitle: 'Insignias obtenidas',
    verify: 'verificar en Credly',
    prev: 'Insignias anteriores',
    next: 'Insignias siguientes',
    viewOnCredly: 'Ver en Credly',
    diplomaAlt: 'Mi diploma de Ingeniero en Computación e Informática',
    viewDiploma: 'Ver diploma en grande',
    close: 'Cerrar',
  },
  stack: {
    filterLabel: 'Filtrar tecnologías',
    filters: {
      all: 'Todos',
      language: 'Lenguajes',
      tool: 'Herramientas',
      framework: 'Frameworks',
      database: 'Bases de datos',
      web: 'Web',
      mobile: 'Mobile',
      desktop: 'Desktop',
    },
    notes: {
      html5: 'La base de cualquier proyecto web: lo uso para estructurar el contenido de todos mis sitios y páginas.',
      css3: 'La base del diseño web: lo uso para personalizar sitios, crear animaciones y diseños responsivos.',
      javascript: 'Vanilla JavaScript: lo uso para dar interactividad a los sitios, manipular el DOM, consumir APIs y escribir scripts.',
      typescript: 'JavaScript con tipos: lo uso en proyectos complejos para tener más control y seguridad sobre los datos.',
      php: 'Backend web: lo uso para la lógica del servidor, API REST, CRUD, validación, autenticación e integraciones.',
      python: 'Datos y automatización: lo uso para scripts, web scraping, visión por computador, generación de reportes y programas de escritorio sencillos.',
      c: 'Fundamentos de programación: lo uso para practicar algoritmos y estructuras de datos.',
      cplusplus: 'Fundamentos y POO: lo uso para practicar algoritmos, estructuras de datos y programación orientada a objetos.',
      java: 'Aplicaciones de escritorio: lo uso para crear programas para la manipulación y visualización de datos.',
      vba: 'Automatización en Excel: lo uso para crear macros, procesar planillas y generar formularios a partir de tablas de datos y plantillas.',
      dart: 'Apps multiplataforma: lo uso con Flutter para desarrollar el frontend de aplicaciones móviles.',
      react: 'Interfaces web: lo uso para crear sitios responsivos y reactivos.',
      nextdotjs: 'Desarrollo full stack: lo uso para crear sitios responsivos y reactivos, con su propio backend integrado.',
      express: 'Backend web: lo uso junto a Node para crear la lógica del servidor y API REST.',
      laravel: 'Desarrollo full stack: lo uso para crear aplicaciones web completas, del backend a las vistas con Blade.',
      tailwindcss: 'Estilos con clases utilitarias: lo uso para personalizar sitios, crear animaciones y diseños responsivos sin archivos CSS complejos.',
      flutter: 'Apps móviles multiplataforma: lo uso para desarrollar el frontend de aplicaciones para Android e iOS.',
      mysql: 'Bases de datos relacionales: lo uso para guardar y gestionar los datos de mis sitios, APIs y aplicaciones.',
      mariadb: 'Bases de datos relacionales: lo uso para guardar y gestionar los datos de mis sitios, APIs y aplicaciones.',
      mongodb: 'Bases de datos NoSQL: lo uso para guardar y gestionar datos sin un esquema fijo.',
      supabase: 'Backend como servicio: lo uso para la base de datos, la autenticación con distintos proveedores y el almacenamiento de archivos.',
      isar: 'Base de datos local: lo uso para guardar datos sin conexión en mis aplicaciones móviles.',
      nodedotjs: 'JavaScript en el servidor: lo uso junto a Express para desarrollar el backend de mis aplicaciones.',
      docker: 'Contenedores: lo uso para crear entornos de desarrollo y desplegar aplicaciones.',
      aws: 'Servicios en la nube: lo uso para servidores (EC2), almacenamiento (S3), funciones (Lambda), bases de datos y balanceo de carga.',
      git: 'Control de versiones: lo uso junto a GitHub en todos mis proyectos para gestionar cambios, ramas y colaboración.',
      github: 'Trabajo colaborativo: lo uso para alojar mis proyectos, trabajar en equipo con pull requests y automatizar con Actions.',
      wordpress: 'Gestor de contenidos: lo uso para crear sitios simples y tiendas e‑commerce.',
    } as Record<string, string>,
  },
  services: {
    listLabel: 'Servicios que ofrezco',
    items: [
      {
        id: 'web',
        name: 'Desarrollo web',
        points: [
          'Landing pages y sitios corporativos',
          'Tiendas online y catálogos',
          'Sistemas web a medida',
          'Mapas interactivos',
        ],
      },
      {
        id: 'mobile',
        name: 'Apps móviles',
        points: [
          'Apps multiplataforma para Android e iOS',
          'Versiones móviles de sitios y sistemas existentes',
        ],
      },
      {
        id: 'desktop',
        name: 'Software de escritorio',
        points: [
          'Aplicaciones de escritorio multiplataforma',
          'Sistemas de gestión',
          'Herramientas a medida',
        ],
      },
      {
        id: 'api',
        name: 'APIs e integración de datos',
        points: [
          'APIs REST a medida',
          'Conexión entre sistemas',
          'Integración con servicios externos',
          'Unificación de datos de distintas fuentes',
        ],
      },
      {
        id: 'automation',
        name: 'Automatización y web scraping',
        points: [
          'Automatización de tareas repetitivas',
          'Extracción de datos desde sitios web',
          'Generación automática de reportes',
        ],
      },
      {
        id: 'database',
        name: 'Bases de datos',
        points: [
          'Diseño de bases de datos relacionales y NoSQL',
          'Optimización de consultas',
          'Limpieza y reestructuración de datos',
          'Migración de planillas Excel a bases de datos',
        ],
      },
      {
        id: 'deploy',
        name: 'Despliegue y producción',
        points: [
          'Despliegue en hosting, VPS y nube',
          'Configuración de dominio, correos y SSL',
          'Despliegue automático (CI/CD)',
          'Migración a la nube',
          'Publicación en Google Play y App Store',
        ],
      },
      {
        id: 'backups',
        name: 'Respaldos y migraciones',
        points: [
          'Respaldos automáticos',
          'Restauración de datos',
          'Migración de datos entre sistemas y versiones',
        ],
      },
    ],
  },
  process: {
    listLabel: 'Fases del ciclo de vida del software',
    phaseLabel: 'Fase',
    activities: 'Actividades',
    deliverables: 'Entregables',
    loop: 'Cada mejora vuelve a planificación',
    practicesTitle: 'Buenas prácticas',
    practices: [
      {
        id: 'clean',
        title: 'Código limpio',
        text: 'Principios SOLID, DRY y KISS, nombres descriptivos y funciones con una sola responsabilidad.',
      },
      {
        id: 'architecture',
        title: 'Arquitectura limpia',
        text: 'Inversión de dependencias y separación por capas para un código desacoplado y testeable.',
      },
      {
        id: 'git',
        title: 'Control de versiones',
        text: 'Git con ramas y pull requests para cada cambio, con un historial ordenado y trazable.',
      },
      {
        id: 'ci',
        title: 'Integración continua',
        text: 'Pipelines en GitHub Actions que ejecutan build, lint y tests en cada push.',
      },
      {
        id: 'responsive',
        title: 'Diseño responsive',
        text: 'Interfaces que se adaptan a cualquier tamaño de pantalla, desde el celular hasta el escritorio.',
      },
      {
        id: 'a11y',
        title: 'Accesibilidad',
        text: 'Sitios que todas las personas puedan usar, incluidas quienes navegan con teclado o lector de pantalla, cuando se requiere.',
      },
      {
        id: 'security',
        title: 'Seguridad',
        text: 'Validación de entradas en cliente y servidor, variables de entorno para credenciales y HTTPS.',
      },
      {
        id: 'performance',
        title: 'Rendimiento y SEO',
        text: 'Carga optimizada, imágenes livianas y metadatos para que los buscadores indexen bien cada página.',
      },
    ],
    prev: 'Fase anterior',
    next: 'Fase siguiente',
    phases: [
      {
        id: 'plan',
        name: 'Planificación',
        activities: [
          'Objetivo y alcance del proyecto',
          'Priorización de funcionalidades',
          'Estimación de tiempos',
          'Identificación de riesgos',
        ],
        deliverables: ['Plan del proyecto'],
        details: {
          'Objetivo y alcance del proyecto':
            'Definir qué se va a construir, para qué sirve y qué queda fuera de esta etapa, para que el proyecto no crezca sin control a mitad de camino.',
          'Priorización de funcionalidades':
            'Ordenar las funcionalidades según su importancia, para que lo esencial esté listo primero y lo deseable se sume después sin arriesgar la entrega.',
          'Estimación de tiempos':
            'Calcular cuánto toma cada parte del trabajo para armar un calendario realista y saber con anticipación cuándo estará listo cada avance.',
          'Identificación de riesgos':
            'Anticipar lo que podría retrasar o complicar el proyecto, como depender de servicios externos o de contenido pendiente, y definir cómo manejarlo.',
          'Plan del proyecto':
            'Documento que reúne objetivo, alcance, prioridades, tiempos y riesgos, y que sirve de guía durante todo el desarrollo.',
        } as Record<string, string>,
      },
      {
        id: 'requirements',
        name: 'Análisis de requerimientos',
        activities: [
          'Levantamiento de requerimientos',
          'Validación de requerimientos',
        ],
        deliverables: ['Especificación de requerimientos (SRS)'],
        details: {
          'Levantamiento de requerimientos':
            'Detallar qué debe hacer el sistema, funcionalidad por funcionalidad, a partir del alcance definido.',
          'Validación de requerimientos':
            'Una revisión conjunta de lo escrito, para confirmar que es lo que realmente se necesita antes de pasar al diseño.',
          'Especificación de requerimientos (SRS)':
            'Documento con los requerimientos funcionales y no funcionales, acordado por ambas partes antes de diseñar.',
        } as Record<string, string>,
      },
      {
        id: 'design',
        name: 'Diseño',
        activities: [
          'Modelado de datos',
          'Diseño de arquitectura',
          'Prototipo de interfaz',
        ],
        deliverables: ['Documento de diseño de software (SDD)'],
        details: {
          'Modelado de datos': 'Definir qué información guarda el sistema y cómo se relaciona entre sí.',
          'Diseño de arquitectura':
            'Definir las partes del sistema y cómo se conectan, representadas con diagramas UML.',
          'Prototipo de interfaz':
            'Bocetos de cada pantalla y un prototipo para revisar el flujo antes de construirlo.',
          'Documento de diseño de software (SDD)':
            'Reúne el modelo de datos, los diagramas UML y el prototipo de interfaz en un solo documento.',
        } as Record<string, string>,
      },
      {
        id: 'build',
        name: 'Implementación',
        activities: [
          'Desarrollo de funcionalidades',
          'Revisión de avances',
        ],
        deliverables: [] as string[],
        details: {
          'Desarrollo de funcionalidades':
            'Construir cada funcionalidad según el diseño, con control de versiones en Git para mantener un historial ordenado de los cambios.',
          'Revisión de avances':
            'Avances funcionando que se revisan durante el desarrollo, para confirmar que el proyecto va en la dirección correcta.',
        } as Record<string, string>,
      },
      {
        id: 'testing',
        name: 'Pruebas',
        activities: [
          'Pruebas unitarias, de integración y end-to-end',
          'Pruebas de aceptación',
        ],
        deliverables: ['Informe de pruebas'],
        details: {
          'Pruebas unitarias, de integración y end-to-end':
            'Cada parte por separado, las partes conectadas entre sí y el sistema completo funcionando.',
          'Pruebas de aceptación': 'Revisar con el cliente que el sistema cumple lo acordado en los requerimientos.',
          'Informe de pruebas':
            'Qué se probó, cómo y con qué resultado.',
        } as Record<string, string>,
      },
      {
        id: 'deploy',
        name: 'Despliegue y entrega',
        activities: [
          'Puesta en producción',
          'Traspaso de accesos y credenciales',
        ],
        deliverables: [
          'Sistema en producción',
          'Código fuente',
          'Documentación técnica',
          'Manual de usuario',
        ],
        details: {
          'Puesta en producción':
            'Publicar el sistema en la infraestructura adecuada para el proyecto (hosting, VPS o nube), con dominio y conexión segura configurados.',
          'Traspaso de accesos y credenciales':
            'Entrega de los accesos al hosting, dominio y servicios usados en el proyecto.',
          'Sistema en producción': 'El sistema publicado y funcionando en su dirección definitiva.',
          'Documentación técnica':
            'Cómo está construido el sistema y cómo instalarlo, configurarlo y mantenerlo.',
          'Manual de usuario': 'Guía paso a paso para usar el sistema en el día a día, cuando el proyecto lo requiere.',
          'Código fuente':
            'Todo el código con su historial de cambios y la versión compilada cuando el proyecto lo requiere, en un .zip con la carpeta .git o mediante traspaso del repositorio si se solicita.',
        } as Record<string, string>,
      },
      {
        id: 'maintenance',
        name: 'Mantenimiento',
        activities: ['Soporte por un período', 'Corrección de errores', 'Mejoras y actualizaciones', 'Respaldos'],
        deliverables: ['Nuevas versiones'],
        details: {
          'Soporte por un período':
            'Acompañamiento después de la entrega, durante el tiempo acordado, para resolver dudas o fallas.',
          'Corrección de errores': 'Arreglar los fallos que aparezcan con el uso real del sistema.',
          'Mejoras y actualizaciones':
            'Nuevas funcionalidades y actualización de dependencias para mantener el sistema seguro y vigente.',
          Respaldos: 'Copias periódicas de la información, para recuperarla si algo falla.',
          'Nuevas versiones': 'Cada cambio se entrega como una nueva versión, con su código y el detalle de lo que cambió.',
        } as Record<string, string>,
      },
    ],
  },
  pet: {
    label: 'Bastián, haz clic para que te diga algo',
    hello: '¡Hola! Soy Bastián. 😁',
    lines: [
      'Revisa mi tech stack. 👀',
      '¿Tienes un proyecto? Escríbeme. 📩',
      'Hello World! 🌍',
      'Funciona en mi máquina. 😅',
      'Si me ignoras, me duermo. 😴',
      'Gracias por pasar. 🙌',
    ],
    tickle: '¡Eso hace cosquillas! 🤣',
    laugh: 'ja',
  },
  footer: {
    prompt: '¿Tienes un proyecto en mente?',
    headline: 'Construyamos',
    headlineMark: 'algo juntos.',
    cta: 'Ir a contacto',
    built: 'Hecho con',
    top: 'Volver arriba',
    links: {
      github: 'GitHub',
      linkedin: 'LinkedIn',
      email: 'Correo',
    },
  },
}

export type Dictionary = typeof es
