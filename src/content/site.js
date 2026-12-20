/*
 * The content of the home page, in English (en), German (de, Swiss
 * spelling) and Greek (el). Written by hand. See CLAUDE.md for the rules
 * every text here has to follow.
 *
 * CommonJS, so the tests in scripts/ can read it too.
 */
const email = 'vchatzipan@gmail.com'

const person = {
  name: {
    en: 'Vasilis Chatzipanagiotis',
    de: 'Vasilis Chatzipanagiotis',
    el: 'Βασίλης Χατζηπαναγιώτης',
  },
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
    el: 'Γεια! Είμαι ο',
  },
  headline: 'AI Agentic Engineer / Senior Fullstack Engineer',
  intro: {
    en:
      'I build LLM and agentic systems end to end, on a base of frontend and fullstack engineering.',
    de:
      'Ich baue LLM- und agentische Systeme von Anfang bis Ende, aufbauend auf Frontend- und Fullstack-Engineering.',
    el:
      'Σχεδιάζω και υλοποιώ συστήματα LLM και agentic συστήματα από άκρη σε άκρη, με βάση το frontend και fullstack engineering.',
  },
  requestCv: {
    label: {
      en: 'Request CV',
      de: 'CV anfordern',
      el: 'Ζητήστε το βιογραφικό',
    },
    subject: {
      en: 'CV request',
      de: 'CV-Anfrage',
      el: 'Αίτημα βιογραφικού',
    },
    body: {
      en:
        'Hi Vasilis,\n\nplease send me your CV.\n\nRole:\nStart date:\nLocation:\n',
      de:
        'Guten Tag Vasilis\n\nBitte senden Sie mir Ihren CV.\n\nRolle:\nStartdatum:\nOrt:\n',
      el:
        'Γεια σου Βασίλη,\n\nθα ήθελα το βιογραφικό σου.\n\nΡόλος:\nΗμερομηνία έναρξης:\nΤοποθεσία:\n',
    },
  },
}

const work = {
  title: {
    en: 'Selected work',
    de: 'Ausgewählte Projekte',
    el: 'Επιλεγμένα έργα',
  },
  // The order of the themes and of the projects inside a theme is by topic.
  themes: [
    {
      id: 'ai',
      title: {
        en: 'AI and agentic engineering',
        de: 'AI und Agentic Engineering',
        el: 'AI και agentic engineering',
      },
    },
    {
      id: 'frontend',
      title: {
        en: 'Frontend architecture',
        de: 'Frontend-Architektur',
        el: 'Αρχιτεκτονική frontend',
      },
    },
    {
      id: 'platform',
      title: {
        en: 'Platform and DevOps',
        de: 'Plattform und DevOps',
        el: 'Πλατφόρμα και DevOps',
      },
    },
    {
      id: 'fullstack',
      title: {
        en: 'Fullstack',
        de: 'Fullstack',
        el: 'Fullstack',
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
        el: 'Γερμανική startup τεχνητής νοημοσύνης (stealth)',
      },
      summary: {
        en:
          'Vision-language models on technical documents: detection pipeline, evaluation, agent tools in the browser (WebMCP) and a built-in chat assistant.',
        de:
          'Vision-Language-Modelle auf technischen Dokumenten: Erkennungs-Pipeline, Evaluation, Agenten-Tools im Browser (WebMCP) und ein integrierter Chat-Assistent.',
        el:
          'Vision-language μοντέλα σε τεχνικά έγγραφα: pipeline αναγνώρισης, αξιολόγηση, εργαλεία για agents στον browser (WebMCP) και ενσωματωμένος chat assistant.',
      },
      stack: [
        'Python',
        'Vision-language models',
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
        el:
          'Συμμετοχή στο «Revenue Copilot»: agent με tool calling και έξι εργαλεία μόνο για ανάγνωση, διαχείριση context και tokens, και σουίτα αξιολόγησης δύο επιπέδων.',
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
        el:
          'Micro-frontends με Webpack Module Federation, κοινή βιβλιοθήκη components και typed API client.',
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
        el:
          'Νέα πλατφόρμα παγκόσμιας αναζήτησης ακινήτων, σύμφωνα με το WCAG 2.1 AA.',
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
        el:
          'Μετάβαση του portal πελατών από Polymer σε Vue 3· συμμετοχή σε προσβάσιμη βιβλιοθήκη components.',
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
        el:
          'Ανακατασκευή του καταλόγου προϊόντων από την αρχή με Angular 20, αρχιτεκτονική Signals-first και οπτικοποιήσεις δεδομένων.',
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
        el:
          'Πλατφόρμα IoT για μπετονιέρες: δεδομένα σε πραγματικό χρόνο και διαδραστικά dashboards.',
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
        el:
          'Μετάβαση των CI/CD pipelines από Jenkins σε GitHub Actions, με κοινό deployment pipeline για OpenShift.',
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
        el:
          'Πλατφόρμα ηλεκτρονικής διακυβέρνησης για άδειες και αιτήσεις: πολλά portals και το εσωτερικό σύστημα διεκπεραίωσης υποθέσεων.',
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
        el:
          'Παρακολούθηση και διαχείριση συμβάντων για σταθμούς παραγωγής ενέργειας: APIs χρονοσειρών και διαδραστικά dashboards.',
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
        el:
          'MVP πλατφόρμας streaming για εκδηλώσεις, με Q&A μεταξύ συμμετεχόντων και διοργανωτών.',
      },
      stack: ['React', 'TypeScript', 'Node.js', 'Azure', 'Auth0', 'Zoom SDK'],
    },
  ],
  // The project pages that are already on the site
  more: {
    title: {
      en: 'More projects',
      de: 'Weitere Projekte',
      el: 'Περισσότερα έργα',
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
      el: 'Όλα τα έργα',
    },
  },
}

const howIWork = {
  title: {
    en: 'How I work',
    de: 'Wie ich arbeite',
    el: 'Πώς δουλεύω',
  },
  intro: {
    en: 'I develop in an agentic workflow, and I have introduced it in a team.',
    de:
      'Ich entwickle in einem agentischen Workflow und habe ihn in einem Team eingeführt.',
    el: 'Δουλεύω με agentic ροή ανάπτυξης και την έχω εισαγάγει σε ομάδα.',
  },
  practices: [
    {
      en: 'Instruction files',
      de: 'Instruktionsdateien',
      el: 'Αρχεία οδηγιών',
    },
    { en: 'Hooks', de: 'Hooks', el: 'Hooks' },
    {
      en: 'Architecture decision records',
      de: 'Architecture Decision Records',
      el: 'Architecture decision records',
    },
    { en: 'Custom skills', de: 'Eigene Skills', el: 'Custom skills' },
    { en: 'Sub-agents', de: 'Sub-Agents', el: 'Sub-agents' },
    { en: 'Git worktrees', de: 'Git-Worktrees', el: 'Git worktrees' },
    { en: 'Stacked PRs', de: 'Stacked PRs', el: 'Stacked PRs' },
    { en: 'Merge queue', de: 'Merge Queue', el: 'Merge queue' },
    { en: 'AI code review', de: 'KI-Code-Review', el: 'AI code review' },
  ],
  outcome: {
    en:
      'The outcome there: more than 190 merged pull requests in four months in a five-person team.',
    de:
      'Das Ergebnis dort: über 190 gemergte Pull Requests in vier Monaten in einem fünfköpfigen Team.',
    el:
      'Το αποτέλεσμα εκεί: περισσότερα από 190 merged pull requests σε τέσσερις μήνες, σε ομάδα πέντε ατόμων.',
  },
}

const stack = {
  title: {
    en: 'Tech stack',
    de: 'Tech-Stack',
    el: 'Τεχνολογίες',
  },
  groups: [
    {
      title: { en: 'AI and agents', de: 'AI und Agenten', el: 'AI και agents' },
      items: [
        'Vision-language models',
        'Tool-calling agents',
        'WebMCP',
        'Vercel AI SDK',
        'LLM evaluation',
        'Claude Code',
      ],
    },
    {
      title: { en: 'Frontend', de: 'Frontend', el: 'Frontend' },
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
      title: { en: 'Backend', de: 'Backend', el: 'Backend' },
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
      title: { en: 'Platform', de: 'Plattform', el: 'Πλατφόρμα' },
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
      title: { en: 'Quality', de: 'Qualität', el: 'Ποιότητα' },
      items: ['Accessibility (WCAG 2.1 AA)', 'Playwright', 'Cypress', 'Jest'],
    },
  ],
}

const clients = {
  title: {
    en: 'Clients',
    de: 'Kunden',
    el: 'Πελάτες',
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
    el: 'Σχετικά με εμένα',
  },
  paragraphs: [
    {
      en:
        'I studied economics in Athens and economics and logistics in Rotterdam. My first career was in shipping: the commercial and technical side of transporting crude oil and chemical products.',
      de:
        'Ich habe Wirtschaftswissenschaften in Athen sowie Ökonomie und Logistik in Rotterdam studiert. Meine erste Laufbahn war in der Schifffahrt: die kaufmännische und technische Seite des Transports von Rohöl und Chemieprodukten.',
      el:
        'Σπούδασα οικονομικά στην Αθήνα και οικονομικά και logistics στο Ρότερνταμ. Η πρώτη μου καριέρα ήταν στη ναυτιλία: η εμπορική και η τεχνική πλευρά της μεταφοράς αργού πετρελαίου και χημικών προϊόντων.',
    },
    {
      en:
        'I also hold a diploma in classical piano. I speak German, English and Greek, and basic Italian.',
      de:
        'Dazu kommt ein Diplom in klassischem Klavier. Ich spreche Deutsch, Englisch und Griechisch sowie etwas Italienisch.',
      el:
        'Έχω επίσης δίπλωμα κλασικού πιάνου. Μιλάω γερμανικά, αγγλικά και ελληνικά, και βασικά ιταλικά.',
    },
  ],
}

const contact = {
  title: {
    en: 'Contact',
    de: 'Kontakt',
    el: 'Επικοινωνία',
  },
  text: {
    en: 'For a role or a project, write to me.',
    de: 'Für eine Rolle oder ein Projekt: Schreiben Sie mir.',
    el: 'Για έναν ρόλο ή ένα έργο, γράψτε μου.',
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
