/*
 * The content of the home page, in English (en) and German (de, Swiss
 * spelling). Written by hand. See CLAUDE.md for the rules
 * every text here has to follow.
 *
 * CommonJS, so the tests in scripts/ can read it too.
 */
const email = 'vchatzipan@gmail.com'

const person = {
  name: 'Vasilis Chatzipanagiotis',
  email,
  links: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/vasilis-chatzipanagiotis',
    },
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/chatzipan',
    },
  ],
}

const hero = {
  greeting: {
    en: 'Hi! My name is',
    de: 'Guten Tag! Ich bin',
  },
  headline: 'AI Agentic Engineer / Senior Fullstack Engineer',
  intro: {
    en:
      'I build LLM and agentic systems end to end, on a base of frontend and fullstack engineering.',
    de:
      'Ich baue LLM- und agentische Systeme von Anfang bis Ende, aufbauend auf Frontend- und Fullstack-Engineering.',
  },
  requestCv: {
    label: {
      en: 'Request CV',
      de: 'CV anfordern',
    },
    subject: {
      en: 'CV request',
      de: 'CV-Anfrage',
    },
    body: {
      en:
        'Hi Vasilis,\n\nplease send me your CV.\n\nRole:\nStart date:\nLocation:\n',
      de:
        'Guten Tag Vasilis\n\nBitte senden Sie mir Ihren CV.\n\nRolle:\nStartdatum:\nOrt:\n',
    },
  },
  // The name of the arrow at the bottom of the hero, for screen readers
  scrollHint: {
    en: 'Scroll to the selected work',
    de: 'Zu den ausgewählten Projekten scrollen',
  },
}

const work = {
  title: {
    en: 'Selected work',
    de: 'Ausgewählte Projekte',
  },
  // The order of the themes and of the projects inside a theme is by topic.
  themes: [
    {
      id: 'ai',
      title: {
        en: 'AI and agentic engineering',
        de: 'KI und Agentic Engineering',
      },
    },
    {
      id: 'frontend',
      title: {
        en: 'Frontend architecture',
        de: 'Frontend-Architektur',
      },
    },
    {
      id: 'platform',
      title: {
        en: 'Platform and DevOps',
        de: 'Plattform und DevOps',
      },
    },
    {
      id: 'fullstack',
      title: {
        en: 'Fullstack',
        de: 'Fullstack',
      },
    },
  ],
  projects: [
    {
      id: 'stealth-ai',
      theme: 'ai',
      name: {
        en: 'German AI startup (stealth)',
        de: 'Deutsches KI-Startup (Stealth)',
      },
      summary: {
        en:
          'Vision-language models on technical documents: detection pipeline, evaluation, agent tools in the browser (WebMCP) and a built-in chat assistant.',
        de:
          'Vision-Language-Modelle auf technischen Dokumenten: Erkennungs-Pipeline, Evaluation, Agenten-Tools im Browser (WebMCP) und ein integrierter Chat-Assistent.',
      },
      stack: [
        'Python',
        { en: 'Vision-language models', de: 'Vision-Language-Modelle' },
        'WebMCP',
        'TypeScript',
        'React',
        'AWS',
      ],
    },
    {
      id: 'happyhotel',
      theme: 'ai',
      name: 'HappyHotel',
      summary: {
        en:
          'Contributed to “Revenue Copilot”: a tool-calling agent with six read-only tools, context and token management, and a two-level eval suite.',
        de:
          'Mitarbeit am «Revenue Copilot»: ein Tool-Calling-Agent mit sechs Read-only-Tools, Kontext- und Token-Management und einer zweistufigen Eval-Suite.',
      },
      stack: ['TypeScript', 'Vercel AI SDK', 'Node.js', 'Angular 19', 'AWS'],
    },
    {
      id: 'ubs',
      theme: 'frontend',
      name: 'UBS Card Center',
      summary: {
        en:
          'Micro-frontends with Webpack Module Federation, a shared component library and a typed API client.',
        de:
          'Micro-Frontends mit Webpack Module Federation, eine gemeinsame Komponentenbibliothek und ein typisierter API-Client.',
      },
      stack: [
        'React',
        'TypeScript',
        'Module Federation',
        'Storybook',
        'Kubernetes',
      ],
    },
    {
      id: 'engel-voelkers',
      theme: 'frontend',
      name: 'Engel & Völkers',
      summary: {
        en:
          'Greenfield platform for global real-estate search, built to WCAG 2.1 AA.',
        de:
          'Greenfield-Plattform für die weltweite Immobiliensuche, umgesetzt nach WCAG 2.1 AA.',
      },
      stack: ['React', 'Next.js', 'TypeScript', 'Vercel', 'Algolia'],
    },
    {
      id: 'sanitas',
      theme: 'frontend',
      name: 'Sanitas',
      summary: {
        en:
          'Customer portal migrated from Polymer to Vue 3; contributed to an accessible component library.',
        de:
          'Kundenportal von Polymer auf Vue 3 migriert; Mitarbeit an einer barrierefreien Komponentenbibliothek.',
      },
      stack: ['Vue 3', 'TypeScript', 'Angular', 'Java', 'Spring Boot'],
    },
    {
      id: 'vibracoustic',
      theme: 'frontend',
      name: 'Vibracoustic',
      summary: {
        en:
          'Product catalogue rebuilt from scratch on Angular 20, with a Signals-first architecture and data visualisations.',
        de:
          'Produktkatalog von Grund auf neu entwickelt, mit Angular 20, Signals-first-Architektur und Datenvisualisierungen.',
      },
      stack: ['Angular 20', 'TypeScript', 'ECharts', 'NestJS', 'Azure'],
    },
    {
      id: 'verifi',
      theme: 'frontend',
      name: 'Verifi',
      summary: {
        en:
          'IoT platform for concrete mixer trucks: real-time data and interactive dashboards.',
        de:
          'IoT-Plattform für Fahrmischer: Echtzeitdaten und interaktive Dashboards.',
      },
      stack: ['Angular 21', 'Ionic', 'NestJS', 'GraphQL', 'Kubernetes'],
    },
    {
      id: 'axa',
      theme: 'platform',
      name: 'AXA',
      summary: {
        en:
          'CI/CD pipelines migrated from Jenkins to GitHub Actions, with a shared deployment pipeline for OpenShift.',
        de:
          'CI/CD-Pipelines von Jenkins auf GitHub Actions migriert, mit einer gemeinsamen Deployment-Pipeline für OpenShift.',
      },
      stack: [
        'GitHub Actions',
        'OpenShift',
        'Artifactory',
        'Docker',
        'SonarQube',
      ],
    },
    {
      id: 'stadt-zuerich',
      theme: 'fullstack',
      name: 'Stadt Zürich',
      summary: {
        en:
          'eGovernment platform for permits and applications: several portals and the internal case-processing system.',
        de:
          'eGovernment-Plattform für Bewilligungen und Gesuche: mehrere Fachportale und das interne Sachbearbeitungssystem.',
      },
      stack: [
        'React',
        'TypeScript',
        'Java',
        'Spring Boot',
        'Kafka',
        'Keycloak',
      ],
    },
    {
      id: 'rwe',
      theme: 'fullstack',
      name: 'RWE',
      summary: {
        en:
          'Monitoring and event management for power plants: time-series APIs and interactive dashboards.',
        de:
          'Monitoring und Event-Management für Kraftwerke: Zeitreihen-APIs und interaktive Dashboards.',
      },
      stack: ['Angular 18', 'NgRx', 'Node.js', 'GraphQL', 'MongoDB', 'Azure'],
    },
    {
      id: 'swisscom',
      theme: 'fullstack',
      name: 'Swisscom',
      summary: {
        en:
          'MVP of a streaming platform for events, with Q&A between participants and organisers.',
        de:
          'MVP einer Streaming-Plattform für Events, mit Q&A zwischen Teilnehmenden und Organisatoren.',
      },
      stack: ['React', 'TypeScript', 'Node.js', 'Azure', 'Auth0', 'Zoom SDK'],
    },
  ],
  // The project pages that are already on the site
  more: {
    title: {
      en: 'More projects',
      de: 'Weitere Projekte',
    },
    pages: [
      { id: 'aboutyou', name: 'AboutYou' },
      { id: 'oasa', name: 'Oasa.Live' },
      { id: 'otto', name: 'OTTO' },
      { id: 'sinnerschrader', name: 'SinnerSchrader' },
      { id: 'volkswagen', name: 'Volkswagen' },
      { id: 'xing', name: 'Xing' },
      { id: 'zalando', name: 'Zalando' },
    ],
    all: {
      en: 'All projects',
      de: 'Alle Projekte',
    },
  },
}

const howIWork = {
  title: {
    en: 'How I work',
    de: 'Wie ich arbeite',
  },
  intro: {
    en: 'I develop in an agentic workflow, and I have introduced it in a team.',
    de:
      'Ich entwickle in einem agentischen Workflow und habe ihn in einem Team eingeführt.',
  },
  practices: [
    {
      en: 'Instruction files',
      de: 'Instruktionsdateien',
    },
    { en: 'Hooks', de: 'Hooks' },
    {
      en: 'Architecture decision records',
      de: 'Architecture Decision Records',
    },
    { en: 'Custom skills', de: 'Eigene Skills' },
    { en: 'Sub-agents', de: 'Sub-Agents' },
    { en: 'Git worktrees', de: 'Git-Worktrees' },
    { en: 'Stacked PRs', de: 'Stacked PRs' },
    { en: 'Merge queue', de: 'Merge Queue' },
    { en: 'AI code review', de: 'KI-Code-Review' },
  ],
  outcome: {
    en:
      'The outcome there: more than 190 merged pull requests in four months in a five-person team.',
    de:
      'Das Ergebnis dort: über 190 gemergte Pull Requests in vier Monaten in einem fünfköpfigen Team.',
  },
}

const stack = {
  title: {
    en: 'Tech stack',
    de: 'Tech-Stack',
  },
  groups: [
    {
      title: { en: 'AI and agents', de: 'KI und Agenten' },
      items: [
        { en: 'Vision-language models', de: 'Vision-Language-Modelle' },
        { en: 'Tool-calling agents', de: 'Tool-Calling-Agenten' },
        'WebMCP',
        'Vercel AI SDK',
        { en: 'LLM evaluation', de: 'LLM-Evaluation' },
        'Claude Code',
      ],
    },
    {
      title: { en: 'Frontend', de: 'Frontend' },
      items: [
        'TypeScript',
        'React',
        'Next.js',
        'Angular',
        'Vue 3',
        'Module Federation',
        'Storybook',
      ],
    },
    {
      title: { en: 'Backend', de: 'Backend' },
      items: [
        'Node.js',
        'NestJS',
        'GraphQL',
        'Python',
        'Java',
        'Spring Boot',
        'MongoDB',
        'Kafka',
      ],
    },
    {
      title: { en: 'Platform', de: 'Plattform' },
      items: [
        'AWS',
        'Azure',
        'Kubernetes',
        'OpenShift',
        'Docker',
        'GitHub Actions',
      ],
    },
    {
      title: { en: 'Quality', de: 'Qualität' },
      items: [
        {
          en: 'Accessibility (WCAG 2.1 AA)',
          de: 'Barrierefreiheit (WCAG 2.1 AA)',
        },
        'Playwright',
        'Cypress',
        'Jest',
      ],
    },
  ],
}

const clients = {
  title: {
    en: 'Clients',
    de: 'Kunden',
  },
  // In alphabetical order
  names: [
    'AboutYou',
    'AXA',
    'Berenberg',
    'ContentFleet',
    'Deutsche Bahn',
    'E-Plus',
    'Engel & Völkers',
    'ERGO',
    'HappyHotel',
    'HeidelbergCement',
    'IONOS',
    'Leica Geosystems',
    'Liqid',
    'Naulos',
    'OTTO',
    'Raiffeisen',
    'RHI Magnesita',
    'RWE',
    'Sanitas',
    'Stadt Zürich',
    'Swisscom',
    'TV Spielfilm',
    'UBS Card Center',
    'Verifi',
    'Vibracoustic',
    'Volkswagen',
    'Xing',
    'Zalando',
    'Zeppelin Group',
  ],
}

const about = {
  title: {
    en: 'About',
    de: 'Über mich',
  },
  paragraphs: [
    {
      en:
        'I studied economics in Athens and economics and logistics in Rotterdam. My first career was in shipping: the commercial and technical side of transporting crude oil and chemical products.',
      de:
        'Ich habe Wirtschaftswissenschaften in Athen sowie Ökonomie und Logistik in Rotterdam studiert. Meine erste Laufbahn war in der Schifffahrt: die kaufmännische und technische Seite des Transports von Rohöl und Chemieprodukten.',
    },
    {
      en:
        'I also hold a diploma in classical piano. I speak German, English and Greek, and basic Italian.',
      de:
        'Dazu kommt ein Diplom in klassischem Klavier. Ich spreche Deutsch, Englisch und Griechisch sowie etwas Italienisch.',
    },
  ],
}

const contact = {
  title: {
    en: 'Contact',
    de: 'Kontakt',
  },
  text: {
    en: 'For a role or a project, write to me.',
    de: 'Für eine Rolle oder ein Projekt: Schreiben Sie mir.',
  },
}

module.exports = {
  about,
  clients,
  contact,
  hero,
  howIWork,
  person,
  stack,
  work,
}
