/*
 * The content of the project pages, in English (en), German (de, Swiss
 * spelling) and Greek (el). Written by hand. See CLAUDE.md for the rules
 * every text here has to follow.
 *
 * `brand` holds the colours of the client, for the panel next to the text.
 * They follow the colours on the client's own website.
 *
 * The name and the summary of a project are in site.js (work.projects),
 * under the same id. The id is also the last part of the URL.
 *
 * CommonJS, so the tests in scripts/ can read it too.
 */
const labels = {
  task: { en: 'The task', de: 'Die Aufgabe', el: 'Το ζητούμενο' },
  built: {
    en: 'What was built',
    de: 'Was gebaut wurde',
    el: 'Τι υλοποιήθηκε',
  },
  numbers: { en: 'In numbers', de: 'In Zahlen', el: 'Σε αριθμούς' },
  stack: { en: 'Stack', de: 'Stack', el: 'Τεχνολογίες' },
  usedBy: { en: 'Used by', de: 'Genutzt von', el: 'Χρησιμοποιείται από' },
  back: {
    en: 'Back to the start page',
    de: 'Zurück zur Startseite',
    el: 'Πίσω στην αρχική σελίδα',
  },
  openProject: {
    en: 'Open the project',
    de: 'Zum Projekt',
    el: 'Δείτε το έργο',
  },
  screenshot: { en: 'Screenshot', de: 'Screenshot', el: 'Στιγμιότυπο' },
}

const projects = [
  {
    id: 'stealth-ai',
    menuName: {
      en: 'AI startup (stealth)',
      de: 'KI-Startup (Stealth)',
      el: 'AI startup (stealth)',
    },
    role: 'AI Agentic Engineer',
    sector: {
      en: 'Artificial intelligence',
      de: 'Künstliche Intelligenz',
      el: 'Τεχνητή νοημοσύνη',
    },
    // Neutral colours on purpose: this page shows no brand of the client
    brand: {
      gradient: ['#6a6a6a', '#3a3a3a 40%', '#1f1f1f 75%', '#111111'],
      label: '#bdbdbd',
    },
    task: {
      en:
        'An AI platform that reads technical documents (PDF). Vision-language models detect components in the documents and write them as annotations into a graph database. The platform also opens its functions to AI agents: through WebMCP (tools that run directly in the web page) and through a built-in chat assistant.',
      de:
        'Eine AI-Plattform, die technische Dokumente (PDF) liest. Vision-Language-Modelle erkennen Komponenten in den Dokumenten und schreiben sie als Annotationen in eine Graphdatenbank. Die Plattform öffnet ihre Funktionen auch für AI-Agenten: über WebMCP (Tools, die direkt in der Webseite laufen) und über einen integrierten Chat-Assistenten.',
      el:
        'Μια πλατφόρμα AI που διαβάζει τεχνικά έγγραφα (PDF). Vision-language μοντέλα αναγνωρίζουν στοιχεία μέσα στα έγγραφα και τα γράφουν ως annotations σε βάση δεδομένων γράφου. Η πλατφόρμα ανοίγει τις λειτουργίες της και σε AI agents: μέσω WebMCP (εργαλεία που τρέχουν απευθείας μέσα στη σελίδα) και μέσω ενσωματωμένου chat assistant.',
    },
    built: [
      {
        en:
          'Detection tasks in Python on top of vision-language models: prompt and instruction design, additional image evidence, multi-step model queries with enlarged image sections, and rule-based linking of the detected components in the graph.',
        de:
          'Erkennungs-Tasks in Python auf Basis von Vision-Language-Modellen: Prompt- und Instruktionsdesign, zusätzliche Bildbelege, mehrstufige Modellabfragen mit vergrösserten Bildausschnitten und regelbasierte Verknüpfung der erkannten Komponenten im Graphen.',
        el:
          'Εργασίες αναγνώρισης σε Python πάνω σε vision-language μοντέλα: σχεδιασμός prompts και οδηγιών, πρόσθετα οπτικά στοιχεία, ερωτήματα προς το μοντέλο σε πολλά βήματα με μεγεθυμένα τμήματα εικόνας, και σύνδεση των αναγνωρισμένων στοιχείων στον γράφο με κανόνες.',
      },
      {
        en:
          'Evaluation: ground truth, synthetically rendered test documents, dev and held-out datasets; scoring with IoU, precision, recall and F1; cost control per run; error analysis of false positives.',
        de:
          'Evaluation: Ground Truth, synthetisch gerenderte Testdokumente, Dev- und Held-out-Datensätze; Bewertung mit IoU, Precision, Recall und F1; Kostenkontrolle pro Lauf; Fehleranalyse der False Positives.',
        el:
          'Αξιολόγηση: ground truth, συνθετικά έγγραφα δοκιμών, dev και held-out σύνολα δεδομένων· βαθμολόγηση με IoU, precision, recall και F1· έλεγχος κόστους ανά εκτέλεση· ανάλυση σφαλμάτων στα false positives.',
      },
      {
        en:
          'LLM infrastructure: migration of all pipeline tasks to another model provider, model selection per task across the whole chain (UI, database, pipeline), and price and cost tracking of model calls.',
        de:
          'LLM-Infrastruktur: Migration aller Pipeline-Tasks zu einem anderen Modell-Provider, Modellwahl pro Task über die ganze Kette (UI, Datenbank, Pipeline) sowie Preis- und Kosten-Tracking der Modellaufrufe.',
        el:
          'Υποδομή LLM: μετάβαση όλων των εργασιών του pipeline σε άλλον πάροχο μοντέλων, επιλογή μοντέλου ανά εργασία σε όλη την αλυσίδα (UI, βάση δεδομένων, pipeline), και παρακολούθηση τιμών και κόστους των κλήσεων.',
      },
      {
        en:
          'Pipeline in the product: detection tasks integrated into the ingest and detection pipeline, versioned releases of the ML library, and a graph schema kept in sync between the ML team and the product, including data migrations.',
        de:
          'Pipeline im Produkt: Integration der Erkennungs-Tasks in die Ingest- und Erkennungs-Pipeline, versionierte Releases der ML-Bibliothek und ein Graph-Schema, das zwischen ML-Team und Produkt synchron bleibt, inklusive Datenmigrationen.',
        el:
          'Pipeline μέσα στο προϊόν: ένταξη των εργασιών αναγνώρισης στο pipeline εισαγωγής και αναγνώρισης, releases της βιβλιοθήκης ML με εκδόσεις, και συγχρονισμός του σχήματος του γράφου ανάμεσα στην ομάδα ML και το προϊόν, μαζί με μεταφορές δεδομένων.',
      },
      {
        en:
          'An editor in React and TypeScript to review and correct the AI annotations: polygon and rectangle tools with snapping, selection, copy / cut / paste, undo / redo. The editor store is the base for the team’s WebMCP tools, through which AI agents read, create and link annotations.',
        de:
          'Ein Editor in React und TypeScript, um die AI-Annotationen zu prüfen und zu korrigieren: Polygon- und Rechteck-Werkzeuge mit Snapping, Auswahl, Kopieren / Ausschneiden / Einfügen, Undo / Redo. Der Editor-Store ist die Grundlage für die WebMCP-Tools des Teams, über die AI-Agenten Annotationen lesen, anlegen und verknüpfen.',
        el:
          'Editor σε React και TypeScript για έλεγχο και διόρθωση των AI annotations: εργαλεία πολυγώνου και ορθογωνίου με snapping, επιλογή, αντιγραφή / αποκοπή / επικόλληση, undo / redo. Το store του editor είναι η βάση για τα WebMCP εργαλεία της ομάδας, με τα οποία οι AI agents διαβάζουν, δημιουργούν και συνδέουν annotations.',
      },
      {
        en:
          'A GraphQL API on top of the graph database: queries, mutations and delete cascades, field-level authorisation, validation of geometries, and optimisation of slow graph queries. The agent tools (WebMCP, chat assistant) use the same API with the rights of the signed-in user.',
        de:
          'Eine GraphQL-API auf der Graphdatenbank: Queries, Mutations und Lösch-Kaskaden, Autorisierung auf Feldebene, Validierung von Geometrien und Optimierung langsamer Graph-Abfragen. Die Agenten-Tools (WebMCP, Chat-Assistent) nutzen dieselbe API mit den Rechten des angemeldeten Benutzers.',
        el:
          'GraphQL API πάνω στη βάση δεδομένων γράφου: queries, mutations και διαδοχικές διαγραφές, εξουσιοδότηση σε επίπεδο πεδίου, έλεγχος εγκυρότητας γεωμετριών και βελτιστοποίηση αργών ερωτημάτων. Τα εργαλεία των agents (WebMCP, chat assistant) χρησιμοποιούν το ίδιο API με τα δικαιώματα του συνδεδεμένου χρήστη.',
      },
      {
        en:
          'The agentic development workflow of a five-person team, built with Claude Code: instruction files, hooks, architecture decision records, custom skills, sub-agents, Git worktrees and persistent memory. All development runs in this workflow, with stacked PRs, a merge queue, AI code review and a check of every merge on the dev environment.',
        de:
          'Der agentische Entwicklungs-Workflow eines fünfköpfigen Teams, aufgebaut mit Claude Code: Instruktionsdateien, Hooks, Architecture Decision Records, eigene Skills, Sub-Agents, Git-Worktrees und persistentes Memory. Die gesamte Entwicklung läuft in diesem Workflow, mit Stacked PRs, Merge Queue, AI-Code-Review und einer Prüfung jedes Merges auf der Dev-Umgebung.',
        el:
          'Η agentic ροή ανάπτυξης μιας ομάδας πέντε ατόμων, στημένη με Claude Code: αρχεία οδηγιών, hooks, architecture decision records, custom skills, sub-agents, Git worktrees και μόνιμη μνήμη. Όλη η ανάπτυξη γίνεται με αυτή τη ροή, με stacked PRs, merge queue, AI code review και έλεγχο κάθε merge στο περιβάλλον dev.',
      },
    ],
    numbers: [
      {
        value: {
          en: '82 min → approx. 6 min',
          de: '82 Min. → ca. 6 Min.',
          el: '82 λεπτά → περ. 6 λεπτά',
        },
        label: {
          en: 'Pipeline run for 9 files of one project',
          de: 'Pipeline-Lauf für 9 Dateien eines Projekts',
          el: 'Εκτέλεση του pipeline για 9 αρχεία ενός έργου',
        },
      },
      {
        value: {
          en: 'approx. 9 min',
          de: 'ca. 9 Min.',
          el: 'περ. 9 λεπτά',
        },
        label: {
          en: '100 pages across 10 parallel projects',
          de: '100 Seiten in 10 parallelen Projekten',
          el: '100 σελίδες σε 10 παράλληλα έργα',
        },
      },
      {
        value: {
          en: '35–80 s → approx. 1 s',
          de: '35–80 s → ca. 1 s',
          el: '35–80 s → περ. 1 s',
        },
        label: {
          en: 'Start-up time of a pipeline step',
          de: 'Startzeit eines Pipeline-Schritts',
          el: 'Χρόνος εκκίνησης ενός βήματος του pipeline',
        },
      },
      {
        value: '95% → 26%',
        label: {
          en: 'CPU load of the database',
          de: 'CPU-Last der Datenbank',
          el: 'Φορτίο CPU της βάσης δεδομένων',
        },
      },
      {
        value: '190+',
        label: {
          en: 'Merged pull requests in four months, in a five-person team',
          de:
            'Gemergte Pull Requests in vier Monaten, in einem fünfköpfigen Team',
          el: 'Merged pull requests σε τέσσερις μήνες, σε ομάδα πέντε ατόμων',
        },
      },
    ],
    stack: [
      'Python',
      'Vision-language models',
      'LLM evaluation',
      'WebMCP',
      'Claude Code',
      'TypeScript',
      'React',
      'GraphQL',
      'Graph database',
      'PostgreSQL',
      'AWS',
      'Playwright',
      'Storybook',
    ],
    diagrams: [
      {
        id: 'system',
        title: {
          en: 'From document to agent tools',
          de: 'Vom Dokument zu den Agenten-Tools',
          el: 'Από το έγγραφο στα εργαλεία των agents',
        },
        steps: [
          {
            label: {
              en: 'Technical documents',
              de: 'Technische Dokumente',
              el: 'Τεχνικά έγγραφα',
            },
            detail: 'PDF',
          },
          {
            label: {
              en: 'Detection pipeline',
              de: 'Erkennungs-Pipeline',
              el: 'Pipeline αναγνώρισης',
            },
            detail: {
              en: 'Vision-language models',
              de: 'Vision-Language-Modelle',
              el: 'Vision-language μοντέλα',
            },
          },
          {
            label: {
              en: 'Graph database',
              de: 'Graphdatenbank',
              el: 'Βάση δεδομένων γράφου',
            },
            detail: {
              en: 'Annotations',
              de: 'Annotationen',
              el: 'Annotations',
            },
          },
          {
            label: 'GraphQL API',
            detail: {
              en: 'Rights of the signed-in user',
              de: 'Rechte des angemeldeten Benutzers',
              el: 'Δικαιώματα του συνδεδεμένου χρήστη',
            },
          },
        ],
        branches: [
          {
            label: 'Editor',
            detail: {
              en: 'People review and correct',
              de: 'Menschen prüfen und korrigieren',
              el: 'Άνθρωποι ελέγχουν και διορθώνουν',
            },
          },
          {
            label: {
              en: 'WebMCP tools',
              de: 'WebMCP-Tools',
              el: 'Εργαλεία WebMCP',
            },
            detail: {
              en: 'AI agents in the web page',
              de: 'AI-Agenten in der Webseite',
              el: 'AI agents μέσα στη σελίδα',
            },
          },
          {
            label: {
              en: 'Chat assistant',
              de: 'Chat-Assistent',
              el: 'Chat assistant',
            },
            detail: {
              en: 'Built into the product',
              de: 'Im Produkt integriert',
              el: 'Ενσωματωμένος στο προϊόν',
            },
          },
        ],
      },
      {
        id: 'workflow',
        title: {
          en: 'The agentic development workflow',
          de: 'Der agentische Entwicklungs-Workflow',
          el: 'Η agentic ροή ανάπτυξης',
        },
        steps: [
          {
            label: {
              en: 'Instructions',
              de: 'Instruktionen',
              el: 'Οδηγίες',
            },
            detail: {
              en: 'Instruction files, skills, hooks, ADRs',
              de: 'Instruktionsdateien, Skills, Hooks, ADRs',
              el: 'Αρχεία οδηγιών, skills, hooks, ADRs',
            },
          },
          {
            label: {
              en: 'Agents at work',
              de: 'Agenten bei der Arbeit',
              el: 'Οι agents δουλεύουν',
            },
            detail: {
              en: 'Sub-agents in Git worktrees',
              de: 'Sub-Agents in Git-Worktrees',
              el: 'Sub-agents σε Git worktrees',
            },
          },
          {
            label: 'Stacked PRs',
            detail: {
              en: 'Small, ordered changes',
              de: 'Kleine, geordnete Änderungen',
              el: 'Μικρές αλλαγές με σειρά',
            },
          },
          {
            label: {
              en: 'AI code review',
              de: 'AI-Code-Review',
              el: 'AI code review',
            },
          },
          {
            label: 'Merge queue',
          },
          {
            label: {
              en: 'Check on dev',
              de: 'Prüfung auf Dev',
              el: 'Έλεγχος στο dev',
            },
            detail: {
              en: 'Every merge',
              de: 'Jeder Merge',
              el: 'Κάθε merge',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'happyhotel',
    role: 'Fullstack Developer, Agentic AI',
    sector: { en: 'Hospitality', de: 'Hotellerie', el: 'Φιλοξενία' },
    brand: {
      gradient: ['#2dc3a8', '#3373eb 35%', '#0b6ce3 55%', '#130b45'],
      label: '#c9d3ea',
    },
    task: {
      en:
        'happyhotel is a SaaS platform for hotel revenue management: price recommendations, automated pricing and competitor rates. With the AI chat assistant “Revenue Copilot”, revenue managers ask questions about prices, analytics and hotel configuration.',
      de:
        'happyhotel ist eine SaaS-Plattform für das Revenue Management von Hotels: Preisempfehlungen, automatisierte Preissetzung und Wettbewerbspreise. Mit dem AI-Chat-Assistenten «Revenue Copilot» stellen Revenue Manager Fragen zu Preisen, Analytics und Hotelkonfiguration.',
      el:
        'Το happyhotel είναι πλατφόρμα SaaS για revenue management ξενοδοχείων: προτάσεις τιμών, αυτόματη τιμολόγηση και τιμές ανταγωνιστών. Με τον AI chat assistant «Revenue Copilot», οι revenue managers κάνουν ερωτήσεις για τιμές, analytics και ρυθμίσεις του ξενοδοχείου.',
    },
    built: [
      {
        en:
          'Contributed to the Revenue Copilot: a tool-calling agent (Vercel AI SDK) with six read-only tools for price changes, analytics charts, open price recommendations, room categories, rate plans and follow-up questions. Text and tool results are streamed, and the frontend renders them as tables and charts. The agent is model-agnostic (OpenAI, Google Gemini).',
        de:
          'Mitarbeit am Revenue Copilot: ein Tool-Calling-Agent (Vercel AI SDK) mit sechs Read-only-Tools für Preisänderungen, Analytics-Charts, offene Preisempfehlungen, Zimmerkategorien, Ratenpläne und Folgefragen. Text und Tool-Ergebnisse werden gestreamt, das Frontend stellt sie als Tabellen und Charts dar. Der Agent ist modellunabhängig (OpenAI, Google Gemini).',
        el:
          'Συμμετοχή στο Revenue Copilot: agent με tool calling (Vercel AI SDK) και έξι εργαλεία μόνο για ανάγνωση: αλλαγές τιμών, γραφήματα analytics, ανοιχτές προτάσεις τιμών, κατηγορίες δωματίων, rate plans και επόμενες ερωτήσεις. Το κείμενο και τα αποτελέσματα των εργαλείων γίνονται stream, και το frontend τα δείχνει ως πίνακες και γραφήματα. Ο agent δεν εξαρτάται από ένα μοντέλο (OpenAI, Google Gemini).',
      },
      {
        en:
          'Context and token management: two-stage compaction of large tool results, stop conditions, deduplication of identical tool calls, and a defined error case when the context is exceeded.',
        de:
          'Kontext- und Token-Management: zweistufige Verdichtung grosser Tool-Ergebnisse, Abbruchbedingungen, Deduplizierung identischer Tool-Aufrufe und ein definierter Fehlerfall bei überschrittenem Kontext.',
        el:
          'Διαχείριση context και tokens: συμπίεση μεγάλων αποτελεσμάτων εργαλείων σε δύο στάδια, συνθήκες τερματισμού, αφαίρεση ίδιων κλήσεων εργαλείων και ορισμένη περίπτωση σφάλματος όταν ξεπεραστεί το context.',
      },
      {
        en:
          'Security and evaluation: read-only design, system prompts only on the server (protection against prompt injection), one agent instance per request for tenant isolation, and rollout with feature flags. An eval suite in two levels: level 1 for behaviour (security, language, refusal of write actions), level 2 for tool routing, tool parameters and multi-step flows, scored with LLM-as-judge.',
        de:
          'Sicherheit und Evaluation: Read-only-Design, System-Prompts nur auf dem Server (Schutz vor Prompt Injection), eine Agent-Instanz pro Request für die Mandantentrennung und Rollout über Feature Flags. Eine Eval-Suite in zwei Stufen: Stufe 1 für das Verhalten (Sicherheit, Sprache, Ablehnung von Schreibaktionen), Stufe 2 für Tool-Routing, Tool-Parameter und mehrstufige Abläufe, bewertet mit LLM-as-Judge.',
        el:
          'Ασφάλεια και αξιολόγηση: σχεδιασμός μόνο για ανάγνωση, system prompts μόνο στον server (προστασία από prompt injection), ένα instance του agent ανά request για απομόνωση των πελατών, και rollout με feature flags. Σουίτα αξιολόγησης σε δύο επίπεδα: επίπεδο 1 για τη συμπεριφορά (ασφάλεια, γλώσσα, άρνηση ενεργειών εγγραφής), επίπεδο 2 για tool routing, παραμέτρους εργαλείων και ροές πολλών βημάτων, με βαθμολόγηση LLM-as-judge.',
      },
      {
        en:
          'The Copilot frontend in Angular 19 with Signals: streamed messages, table and chart widgets, Markdown rendering, suggested follow-up questions, display of context usage and saved conversations.',
        de:
          'Das Copilot-Frontend in Angular 19 mit Signals: gestreamte Nachrichten, Tabellen- und Chart-Widgets, Markdown-Rendering, vorgeschlagene Folgefragen, Anzeige der Kontextnutzung und gespeicherte Unterhaltungen.',
        el:
          'Το frontend του Copilot σε Angular 19 με Signals: μηνύματα σε stream, widgets πινάκων και γραφημάτων, Markdown, προτεινόμενες επόμενες ερωτήσεις, ένδειξη χρήσης του context και αποθηκευμένες συνομιλίες.',
      },
      {
        en:
          'Product features across frontend and backend: an audit log for the automated-pricing settings, competitor-rate tables, email templates in the user’s language, and the integration of a new data source for competitor rates.',
        de:
          'Produkt-Features in Frontend und Backend: ein Audit-Log für die Einstellungen der automatisierten Preissetzung, Tabellen mit Wettbewerbspreisen, E-Mail-Templates in der Sprache des Benutzers und die Anbindung einer neuen Datenquelle für Wettbewerbspreise.',
        el:
          'Λειτουργίες προϊόντος σε frontend και backend: audit log για τις ρυθμίσεις της αυτόματης τιμολόγησης, πίνακες με τιμές ανταγωνιστών, email templates στη γλώσσα του χρήστη και σύνδεση νέας πηγής δεδομένων για τιμές ανταγωνιστών.',
      },
    ],
    numbers: [
      {
        value: '6',
        label: {
          en: 'Read-only tools of the agent',
          de: 'Read-only-Tools des Agenten',
          el: 'Εργαλεία του agent, μόνο για ανάγνωση',
        },
      },
      {
        value: {
          en: 'max. 10',
          de: 'max. 10',
          el: 'έως 10',
        },
        label: {
          en: 'Steps before the agent stops',
          de: 'Schritte, bis der Agent stoppt',
          el: 'Βήματα πριν σταματήσει ο agent',
        },
      },
      {
        value: {
          en: 'approx. 92%',
          de: 'ca. 92%',
          el: 'περ. 92%',
        },
        label: {
          en: 'Token budget, as a share of the context window',
          de: 'Token-Budget, als Anteil des Kontextfensters',
          el: 'Όριο tokens, ως ποσοστό του context window',
        },
      },
      {
        value: '2',
        label: {
          en: 'Levels in the eval suite',
          de: 'Stufen in der Eval-Suite',
          el: 'Επίπεδα στη σουίτα αξιολόγησης',
        },
      },
    ],
    stack: [
      'TypeScript',
      'Node.js 22',
      'Express',
      'Vercel AI SDK',
      'zod',
      'MongoDB',
      'RabbitMQ',
      'Angular 19',
      'NGXS',
      'RxJS',
      'Chart.js',
      'Storybook',
      'AWS',
      'Terraform',
      'GitLab CI',
      'Playwright',
    ],
  },
  {
    id: 'ubs',
    role: 'Frontend Architect',
    sector: { en: 'Banking', de: 'Banken', el: 'Τραπεζικός τομέας' },
    brand: {
      gradient: ['#e60000', '#8f0000 40%', '#1c1c1c 80%'],
      label: '#ff8a8a',
    },
    task: {
      en:
        'Bank-internal applications and reusable components for UBS Card Center, as part of the company’s frontend architecture team.',
      de:
        'Bankinterne Applikationen und wiederverwendbare Komponenten für UBS Card Center, als Teil des Frontend-Architektur-Teams des Unternehmens.',
      el:
        'Εσωτερικές εφαρμογές της τράπεζας και επαναχρησιμοποιήσιμα components για το UBS Card Center, ως μέλος της ομάδας αρχιτεκτονικής frontend της εταιρείας.',
    },
    built: [
      {
        en:
          'Architecture and development of micro-frontends with Webpack Module Federation, React and TypeScript.',
        de:
          'Architektur und Entwicklung von Micro-Frontends mit Webpack Module Federation, React und TypeScript.',
        el:
          'Αρχιτεκτονική και ανάπτυξη micro-frontends με Webpack Module Federation, React και TypeScript.',
      },
      {
        en:
          'Reusable components with shadCN, Radix UI, Tailwind and Storybook; forms with zod and react-hook-form; data loading with TanStack Query.',
        de:
          'Wiederverwendbare Komponenten mit shadCN, Radix UI, Tailwind und Storybook; Formulare mit zod und react-hook-form; Datenabfragen mit TanStack Query.',
        el:
          'Επαναχρησιμοποιήσιμα components με shadCN, Radix UI, Tailwind και Storybook· φόρμες με zod και react-hook-form· φόρτωση δεδομένων με TanStack Query.',
      },
      {
        en:
          'The backend integration refactored to a TypeScript SDK, generated from OpenAPI with HeyAPI.',
        de:
          'Refactoring der Backend-Anbindung auf ein TypeScript-SDK, generiert aus OpenAPI mit HeyAPI.',
        el:
          'Αναδιάρθρωση της σύνδεσης με το backend σε TypeScript SDK, που παράγεται από OpenAPI με το HeyAPI.',
      },
      {
        en: 'Test coverage with Cypress (end to end) and Jest.',
        de: 'Testabdeckung mit Cypress (End-to-End) und Jest.',
        el: 'Κάλυψη με tests σε Cypress (end to end) και Jest.',
      },
      {
        en:
          'Micro-frontends and component libraries in Docker containers, for consistent development and test environments. Together with the DevOps team: deployment of the federated modules to Kubernetes clusters with Helm charts, with a configuration per environment and zero-downtime updates.',
        de:
          'Micro-Frontends und Komponentenbibliotheken in Docker-Containern, für einheitliche Entwicklungs- und Testumgebungen. Zusammen mit dem DevOps-Team: Deployment der föderierten Module in Kubernetes-Cluster mit Helm Charts, mit einer Konfiguration pro Umgebung und Updates ohne Downtime.',
        el:
          'Micro-frontends και βιβλιοθήκες components σε Docker containers, για ίδια περιβάλλοντα ανάπτυξης και δοκιμών. Μαζί με την ομάδα DevOps: deployment των federated modules σε Kubernetes clusters με Helm charts, με ρύθμιση ανά περιβάλλον και ενημερώσεις χωρίς διακοπή.',
      },
    ],
    stack: [
      'React',
      'TypeScript',
      'Webpack Module Federation',
      'shadCN',
      'Radix UI',
      'Tailwind',
      'Storybook',
      'zod',
      'react-hook-form',
      'TanStack Query',
      'HeyAPI',
      'Cypress',
      'Jest',
      'Docker',
      'Kubernetes',
      'Helm',
    ],
  },
  {
    id: 'engel-voelkers',
    role: 'Senior Fullstack Engineer',
    sector: { en: 'Real estate', de: 'Immobilien', el: 'Ακίνητα' },
    brand: {
      gradient: ['#ff5a4d', '#e60000 35%', '#c80000 60%', '#910f05'],
      label: '#ffd0c8',
    },
    task: {
      en:
        'A greenfield platform for global real-estate search. The German-speaking market has regulated accessibility requirements, so new features had to meet WCAG 2.1 Level AA and BitV 2.0.',
      de:
        'Eine Greenfield-Plattform für die weltweite Immobiliensuche. Im deutschsprachigen Markt ist Barrierefreiheit reguliert, darum mussten neue Features WCAG 2.1 Level AA und BitV 2.0 erfüllen.',
      el:
        'Μια νέα πλατφόρμα για παγκόσμια αναζήτηση ακινήτων. Η γερμανόφωνη αγορά έχει κανονισμούς για την προσβασιμότητα, γι’ αυτό οι νέες λειτουργίες έπρεπε να καλύπτουν το WCAG 2.1 Level AA και το BitV 2.0.',
    },
    built: [
      {
        en:
          'New UI features that meet WCAG 2.1 AA and BitV 2.0: ARIA landmarks and roles, semantic HTML, full keyboard navigation, focus management and reduced-motion support.',
        de:
          'Neue UI-Features nach WCAG 2.1 AA und BitV 2.0: ARIA-Landmarks und -Rollen, semantisches HTML, vollständige Tastaturbedienung, Fokus-Management und Unterstützung für reduzierte Bewegung.',
        el:
          'Νέες λειτουργίες UI σύμφωνα με WCAG 2.1 AA και BitV 2.0: ARIA landmarks και roles, σημασιολογικό HTML, πλήρης πλοήγηση με πληκτρολόγιο, διαχείριση focus και υποστήριξη για μειωμένη κίνηση.',
      },
      {
        en:
          'Screen reader optimisation (NVDA, VoiceOver), automated contrast checks (Axe DevTools) and manual audits.',
        de:
          'Optimierung für Screenreader (NVDA, VoiceOver), automatisierte Kontrastprüfungen (Axe DevTools) und manuelle Audits.',
        el:
          'Βελτιστοποίηση για screen readers (NVDA, VoiceOver), αυτόματοι έλεγχοι αντίθεσης (Axe DevTools) και χειροκίνητοι έλεγχοι.',
      },
      {
        en: 'Migration of the map from Mapbox to Google Maps.',
        de: 'Migration der Karte von Mapbox zu Google Maps.',
        el: 'Μετάβαση του χάρτη από Mapbox σε Google Maps.',
      },
      {
        en:
          'Node.js APIs as Vercel Edge Functions, connected to Google Firestore.',
        de:
          'Node.js-APIs als Vercel Edge Functions, angebunden an Google Firestore.',
        el:
          'Node.js APIs ως Vercel Edge Functions, συνδεδεμένα με το Google Firestore.',
      },
      {
        en: 'A custom email template system with MJML and React.',
        de: 'Ein eigenes E-Mail-Template-System mit MJML und React.',
        el: 'Ένα δικό μας σύστημα email templates με MJML και React.',
      },
    ],
    stack: [
      'React',
      'Next.js',
      'TypeScript',
      'Vercel',
      'Node.js',
      'Google Firestore',
      'Google Maps',
      'Algolia',
      'Material UI',
      'Styled Components',
      'GitLab',
      'Figma',
    ],
  },
  {
    id: 'sanitas',
    role: 'Lead Fullstack Engineer',
    sector: { en: 'Insurance', de: 'Versicherung', el: 'Ασφάλειες' },
    brand: {
      gradient: ['#8ecc66', '#43aa00 25%', '#00765a 55%', '#05634d'],
      label: '#c3fac8',
    },
    task: {
      en:
        'The customer portal of the insurer Sanitas: a migration away from Polymer, and new features according to WCAG 2.1 AA.',
      de:
        'Das Kundenportal der Versicherung Sanitas: eine Migration weg von Polymer und neue Features gemäss WCAG 2.1 AA.',
      el:
        'Το portal πελατών της ασφαλιστικής Sanitas: μετάβαση από το Polymer και νέες λειτουργίες σύμφωνα με το WCAG 2.1 AA.',
    },
    built: [
      {
        en:
          'Migration from Polymer to Vue.js, then from Vue 2 to Vue 3 (Composition API) with TypeScript. Composables replaced Vuex.',
        de:
          'Migration von Polymer zu Vue.js, danach von Vue 2 zu Vue 3 (Composition API) mit TypeScript. Composables ersetzten Vuex.',
        el:
          'Μετάβαση από Polymer σε Vue.js, και μετά από Vue 2 σε Vue 3 (Composition API) με TypeScript. Τα composables αντικατέστησαν το Vuex.',
      },
      {
        en: 'New customer portal features according to WCAG 2.1 AA.',
        de: 'Neue Features im Kundenportal gemäss WCAG 2.1 AA.',
        el: 'Νέες λειτουργίες στο portal πελατών σύμφωνα με το WCAG 2.1 AA.',
      },
      {
        en:
          'Contribution to a reusable component library with built-in accessibility: ARIA, semantic elements, no keyboard traps, and live regions for dynamic content.',
        de:
          'Mitarbeit an einer wiederverwendbaren Komponentenbibliothek mit eingebauter Barrierefreiheit: ARIA, semantische Elemente, keine Tastaturfallen und Live-Regionen für dynamische Inhalte.',
        el:
          'Συμμετοχή σε επαναχρησιμοποιήσιμη βιβλιοθήκη components με ενσωματωμένη προσβασιμότητα: ARIA, σημασιολογικά στοιχεία, χωρίς παγίδες πληκτρολογίου, και live regions για δυναμικό περιεχόμενο.',
      },
      {
        en: 'An Angular and ngrx DevOps application for the team.',
        de: 'Eine DevOps-Applikation mit Angular und ngrx für das Team.',
        el: 'Εφαρμογή DevOps με Angular και ngrx για την ομάδα.',
      },
      {
        en:
          'Backend work in Java and Spring Boot: user authentication, data security and the integration of third-party services.',
        de:
          'Backend-Entwicklung in Java und Spring Boot: Benutzer-Authentifizierung, Datensicherheit und die Anbindung von Drittdiensten.',
        el:
          'Ανάπτυξη backend σε Java και Spring Boot: ταυτοποίηση χρηστών, ασφάλεια δεδομένων και σύνδεση με υπηρεσίες τρίτων.',
      },
      {
        en: 'Maintenance of the customer portal chat (JavaScript, WebSockets).',
        de: 'Wartung des Chats im Kundenportal (JavaScript, WebSockets).',
        el: 'Συντήρηση του chat στο portal πελατών (JavaScript, WebSockets).',
      },
    ],
    stack: [
      'Vue.js',
      'TypeScript',
      'Angular',
      'ngrx',
      'Java',
      'Spring Boot',
      'Tailwind',
      'SonarQube',
      'Adobe Experience Manager',
    ],
  },
  {
    id: 'swisscom',
    role: 'Software Architect',
    sector: {
      en: 'Telecommunications',
      de: 'Telekommunikation',
      el: 'Τηλεπικοινωνίες',
    },
    brand: {
      gradient: ['#147df5', '#0445c8 35%', '#0537a5 60%', '#001155'],
      label: '#a9cdff',
    },
    task: {
      en:
        'An MVP of an online streaming platform for Swisscom events, including Q&A sessions between participants and organisers.',
      de:
        'Ein MVP einer Online-Streaming-Plattform für Swisscom-Events, inklusive Q&A-Sessions zwischen Teilnehmenden und Organisatoren.',
      el:
        'Ένα MVP πλατφόρμας online streaming για εκδηλώσεις της Swisscom, με Q&A ανάμεσα σε συμμετέχοντες και διοργανωτές.',
    },
    built: [
      {
        en: 'Concept and design of the user interfaces.',
        de: 'Konzeption und Design der Benutzeroberflächen.',
        el: 'Σύλληψη και σχεδιασμός των οθονών.',
      },
      {
        en:
          'Implementation with React, TypeScript and shadCN in the frontend, and Node.js with Express in the backend.',
        de:
          'Umsetzung mit React, TypeScript und shadCN im Frontend sowie Node.js mit Express im Backend.',
        el:
          'Υλοποίηση με React, TypeScript και shadCN στο frontend, και Node.js με Express στο backend.',
      },
      {
        en: 'Azure Cloud, Azure Cosmos DB, Auth0 and the Zoom SDK.',
        de: 'Azure Cloud, Azure Cosmos DB, Auth0 und das Zoom SDK.',
        el: 'Azure Cloud, Azure Cosmos DB, Auth0 και το Zoom SDK.',
      },
      {
        en: 'Set-up and management of the CI/CD pipelines.',
        de: 'Aufbau und Betreuung der CI/CD-Pipelines.',
        el: 'Στήσιμο και διαχείριση των CI/CD pipelines.',
      },
    ],
    stack: [
      'React',
      'TypeScript',
      'shadCN',
      'Node.js',
      'Express',
      'Azure',
      'Azure Cosmos DB',
      'Auth0',
      'Zoom SDK',
    ],
  },
  {
    id: 'rwe',
    role: 'Senior Software Engineer',
    sector: { en: 'Energy', de: 'Energie', el: 'Ενέργεια' },
    brand: {
      gradient: ['#3ed8c3', '#00a19f 30%', '#1d4477 70%'],
      label: '#3ed8c3',
    },
    task: {
      en:
        'Internal applications for monitoring and event management of power plants and energy facilities, in an NX monorepo. There was no dedicated design team.',
      de:
        'Interne Applikationen für Monitoring und Event-Management von Kraftwerken und Energieanlagen, in einem NX-Monorepo. Es gab kein eigenes Design-Team.',
      el:
        'Εσωτερικές εφαρμογές για παρακολούθηση και διαχείριση συμβάντων σε σταθμούς παραγωγής και ενεργειακές εγκαταστάσεις, σε NX monorepo. Δεν υπήρχε ξεχωριστή ομάδα design.',
    },
    built: [
      {
        en:
          'New microservices and time-series APIs with Node.js, MongoDB and GraphQL (Apollo Server) on Azure.',
        de:
          'Neue Microservices und Zeitreihen-APIs mit Node.js, MongoDB und GraphQL (Apollo Server) auf Azure.',
        el:
          'Νέα microservices και APIs χρονοσειρών με Node.js, MongoDB και GraphQL (Apollo Server) στο Azure.',
      },
      {
        en:
          'Screens and interactive dashboards, designed together with the product owners: wireframes, mockups and layout variants in Figma, with feedback rounds on data visualisations and user flows.',
        de:
          'Screens und interaktive Dashboards, gemeinsam mit den Product Ownern entworfen: Wireframes, Mockups und Layout-Varianten in Figma, mit Feedback-Runden zu Datenvisualisierungen und User Flows.',
        el:
          'Οθόνες και διαδραστικά dashboards, σχεδιασμένα μαζί με τους product owners: wireframes, mockups και παραλλαγές layout στο Figma, με γύρους σχολίων για τις οπτικοποιήσεις δεδομένων και τις ροές χρήστη.',
      },
      {
        en:
          'UI components in TypeScript and Angular 18 (NgRx, RxJS, Signals API), with AG Grid and Highcharts.',
        de:
          'UI-Komponenten in TypeScript und Angular 18 (NgRx, RxJS, Signals API), mit AG Grid und Highcharts.',
        el:
          'UI components σε TypeScript και Angular 18 (NgRx, RxJS, Signals API), με AG Grid και Highcharts.',
      },
      {
        en:
          'Test coverage with Cypress (end to end) and Jest (component and API unit tests).',
        de:
          'Testabdeckung mit Cypress (End-to-End) und Jest (Unit-Tests für Komponenten und APIs).',
        el:
          'Κάλυψη με tests σε Cypress (end to end) και Jest (unit tests για components και APIs).',
      },
    ],
    stack: [
      'Angular 18',
      'TypeScript',
      'NgRx',
      'RxJS',
      'AG Grid',
      'Highcharts',
      'Node.js',
      'GraphQL (Apollo Server)',
      'MongoDB',
      'Azure',
      'NX',
      'Figma',
      'Cypress',
      'Jest',
    ],
  },
  {
    id: 'stadt-zuerich',
    role: 'Fullstack Developer',
    sector: {
      en: 'Public sector',
      de: 'Öffentlicher Sektor',
      el: 'Δημόσιος τομέας',
    },
    brand: {
      gradient: ['#4a40e0', '#0f05a0 45%', '#0a0370'],
      label: '#b9b5ff',
    },
    task: {
      en:
        'The eGovernment platform of the City of Zurich for permits and applications: several specialised portals and the internal case-processing system, with integrations into other systems.',
      de:
        'Die eGovernment-Plattform der Stadt Zürich für Bewilligungen und Gesuche: mehrere Fachportale und das interne Sachbearbeitungssystem, mit Anbindungen an weitere Systeme.',
      el:
        'Η πλατφόρμα ηλεκτρονικής διακυβέρνησης της πόλης της Ζυρίχης για άδειες και αιτήσεις: πολλά εξειδικευμένα portals και το εσωτερικό σύστημα διεκπεραίωσης υποθέσεων, με συνδέσεις προς άλλα συστήματα.',
    },
    built: [
      {
        en:
          'Fullstack development with a frontend focus: React and TypeScript (Vite, TanStack Query) in the frontend; Java and Spring Boot 4 with MongoDB, Kafka and MapStruct in the backend.',
        de:
          'Fullstack-Entwicklung mit Frontend-Schwerpunkt: React und TypeScript (Vite, TanStack Query) im Frontend; Java und Spring Boot 4 mit MongoDB, Kafka und MapStruct im Backend.',
        el:
          'Ανάπτυξη fullstack με έμφαση στο frontend: React και TypeScript (Vite, TanStack Query) στο frontend· Java και Spring Boot 4 με MongoDB, Kafka και MapStruct στο backend.',
      },
      {
        en:
          'A shared React library and a shared Java API, so every portal captures the parties of a procedure in the same way.',
        de:
          'Eine gemeinsame React-Bibliothek und eine gemeinsame Java-API, damit jedes Portal die Verfahrensbeteiligten gleich erfasst.',
        el:
          'Κοινή βιβλιοθήκη React και κοινό Java API, ώστε κάθε portal να καταγράφει με τον ίδιο τρόπο τα μέρη μιας διαδικασίας.',
      },
      {
        en:
          'Migration of existing forms across the whole chain: portal, shared layer, core API and PDF.',
        de:
          'Migration bestehender Formulare über die ganze Kette: Portal, gemeinsame Schicht, Core-API und PDF.',
        el:
          'Μεταφορά υπαρχουσών φορμών σε όλη την αλυσίδα: portal, κοινό επίπεδο, core API και PDF.',
      },
      {
        en: 'An access concept with Keycloak and OIDC.',
        de: 'Ein Zugriffskonzept mit Keycloak und OIDC.',
        el: 'Σχεδιασμός πρόσβασης με Keycloak και OIDC.',
      },
    ],
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'TanStack Query',
      'Java',
      'Spring Boot 4',
      'MongoDB',
      'Kafka',
      'MapStruct',
      'Keycloak (OIDC)',
    ],
  },
  {
    id: 'axa',
    role: 'Platform Engineer',
    sector: { en: 'Insurance', de: 'Versicherung', el: 'Ασφάλειες' },
    brand: {
      gradient: ['#4658fc', '#0000d2 30%', '#00008f 60%', '#0c0e45'],
      label: '#b7c6ff',
    },
    task: {
      en:
        'Several OpenAPI backend services had their CI/CD pipelines on Jenkins. The pipelines moved to GitHub Actions and stayed in line with the existing release process.',
      de:
        'Mehrere OpenAPI-Backend-Services hatten ihre CI/CD-Pipelines auf Jenkins. Die Pipelines zogen auf GitHub Actions um und blieben im Einklang mit dem bestehenden Release-Prozess.',
      el:
        'Αρκετά OpenAPI backend services είχαν τα CI/CD pipelines τους στο Jenkins. Τα pipelines μεταφέρθηκαν στο GitHub Actions και έμειναν συμβατά με την υπάρχουσα διαδικασία release.',
    },
    built: [
      {
        en:
          'Migration of the pipelines from Jenkins to GitHub Actions, with reusable workflows and composite actions for Node.js and Maven services.',
        de:
          'Migration der Pipelines von Jenkins auf GitHub Actions, mit wiederverwendbaren Workflows und Composite Actions für Node.js- und Maven-Services.',
        el:
          'Μετάβαση των pipelines από Jenkins σε GitHub Actions, με επαναχρησιμοποιήσιμα workflows και composite actions για services σε Node.js και Maven.',
      },
      {
        en:
          'A shared deployment pipeline for OpenShift: artifact packaging, image promotion in Artifactory, and controlled deployments to DEV, PREPROD and PROD.',
        de:
          'Eine gemeinsame Deployment-Pipeline für OpenShift: Artefakt-Packaging, Image Promotion in Artifactory und kontrollierte Deployments nach DEV, PREPROD und PROD.',
        el:
          'Κοινό deployment pipeline για OpenShift: πακετάρισμα artifacts, προώθηση images στο Artifactory και ελεγχόμενα deployments σε DEV, PREPROD και PROD.',
      },
      {
        en: 'SonarQube quality gates, Git version tags and GitHub releases.',
        de: 'SonarQube Quality Gates, Git-Versions-Tags und GitHub Releases.',
        el: 'SonarQube quality gates, Git tags εκδόσεων και GitHub releases.',
      },
      {
        en:
          'Validation of the production change number and deployment switches, aligned with the existing Jenkins process.',
        de:
          'Validierung der Change-Nummer für die Produktion und Deployment-Schalter, abgestimmt auf den bestehenden Jenkins-Prozess.',
        el:
          'Έλεγχος του αριθμού αλλαγής για την παραγωγή και διακόπτες deployment, σύμφωνα με την υπάρχουσα διαδικασία του Jenkins.',
      },
    ],
    stack: [
      'GitHub Actions',
      'OpenShift',
      'Artifactory',
      'Docker',
      'Node.js',
      'Java / Maven',
      'SonarQube',
    ],
    diagrams: [
      {
        id: 'pipeline',
        title: {
          en: 'The shared deployment pipeline',
          de: 'Die gemeinsame Deployment-Pipeline',
          el: 'Το κοινό deployment pipeline',
        },
        steps: [
          {
            label: {
              en: 'Build and test',
              de: 'Build und Test',
              el: 'Build και test',
            },
            detail: {
              en: 'Reusable workflows: Node.js, Maven',
              de: 'Wiederverwendbare Workflows: Node.js, Maven',
              el: 'Επαναχρησιμοποιήσιμα workflows: Node.js, Maven',
            },
          },
          {
            label: 'Quality gate',
            detail: 'SonarQube',
          },
          {
            label: {
              en: 'Package',
              de: 'Packaging',
              el: 'Πακετάρισμα',
            },
            detail: {
              en: 'Artifact and image',
              de: 'Artefakt und Image',
              el: 'Artifact και image',
            },
          },
          {
            label: {
              en: 'Promote image',
              de: 'Image Promotion',
              el: 'Προώθηση image',
            },
            detail: 'Artifactory',
          },
          { label: 'DEV', detail: 'OpenShift' },
          { label: 'PREPROD', detail: 'OpenShift' },
          {
            label: 'PROD',
            detail: {
              en: 'Change number is checked',
              de: 'Change-Nummer wird geprüft',
              el: 'Έλεγχος αριθμού αλλαγής',
            },
          },
        ],
      },
    ],
  },
]

/*
 * The descriptions of the older project pages. The key is the last part of
 * the URL. The panel of these pages (logo, sector, position, year, stack)
 * still comes from gatsby-config.js.
 */
const olderProjects = {
  aboutyou: {
    summary: {
      en:
        'Migration of the ABOUT YOU online shop to a server-rendered single-page application.',
      de:
        'Migration des Onlineshops von ABOUT YOU zu einer servergerenderten Single-Page-Anwendung.',
      el:
        'Μετάβαση του ηλεκτρονικού καταστήματος της ABOUT YOU σε single-page εφαρμογή με server-side rendering.',
    },
    task: {
      en:
        'The web application of the e-shop was to become a modern single-page application with server-side rendering (SSR: the server sends finished HTML), based on Node and Express.',
      de:
        'Die Webanwendung des E-Shops sollte eine moderne Single-Page-Anwendung mit Server-Side Rendering werden (SSR: der Server liefert fertiges HTML), auf Basis von Node und Express.',
      el:
        'Η web εφαρμογή του e-shop έπρεπε να γίνει μια σύγχρονη single-page εφαρμογή με server-side rendering (SSR: ο server στέλνει έτοιμο HTML), πάνω σε Node και Express.',
    },
    built: [
      {
        en:
          'Migration and further development of the shop as an SSR single-page application with TypeScript, React, Redux and Ramda.',
        de:
          'Migration und Weiterentwicklung des Shops als SSR-Single-Page-Anwendung mit TypeScript, React, Redux und Ramda.',
        el:
          'Μετάβαση και περαιτέρω ανάπτυξη του καταστήματος ως SSR single-page εφαρμογή με TypeScript, React, Redux και Ramda.',
      },
      {
        en: 'Component tests with Jest and Enzyme.',
        de: 'Komponententests mit Jest und Enzyme.',
        el: 'Tests των components με Jest και Enzyme.',
      },
    ],
    stack: [
      'TypeScript',
      'React',
      'Redux',
      'Ramda',
      'Node.js',
      'Express',
      'Jest',
      'Enzyme',
    ],
  },
  oasa: {
    summary: {
      en:
        'A live map of the public transport of Athens, built as a progressive web app.',
      de:
        'Eine Live-Karte des öffentlichen Verkehrs von Athen, gebaut als Progressive Web App.',
      el:
        'Ένας ζωντανός χάρτης των συγκοινωνιών της Αθήνας, ως progressive web app.',
    },
    task: {
      en:
        'A private project. It shows the public transport system of Athens on a map in real time. It is a PWA (progressive web app: a website that can be installed like an app).',
      de:
        'Ein privates Projekt. Es zeigt das Nahverkehrssystem von Athen in Echtzeit auf einer Karte. Es ist eine PWA (Progressive Web App: eine Website, die sich wie eine App installieren lässt).',
      el:
        'Ένα προσωπικό έργο. Δείχνει το σύστημα συγκοινωνιών της Αθήνας πάνω σε χάρτη, σε πραγματικό χρόνο. Είναι PWA (progressive web app: ιστοσελίδα που εγκαθίσταται όπως μια εφαρμογή).',
    },
    built: [
      {
        en:
          'Concept, architecture and development of the geographic real-time view.',
        de:
          'Konzeption, Architektur und Entwicklung der geografischen Echtzeitdarstellung.',
        el:
          'Σύλληψη, αρχιτεκτονική και ανάπτυξη της γεωγραφικής απεικόνισης σε πραγματικό χρόνο.',
      },
      {
        en:
          'AWS Lambda functions that fetch the data every day, process it and store it in S3.',
        de:
          'AWS-Lambda-Funktionen, die die Daten täglich abrufen, verarbeiten und in S3 speichern.',
        el:
          'Συναρτήσεις AWS Lambda που κάθε μέρα ανακτούν τα δεδομένα, τα επεξεργάζονται και τα αποθηκεύουν στο S3.',
      },
      {
        en: 'Setup and maintenance of the CI/CD pipelines.',
        de: 'Aufbau und Betrieb der CI/CD-Pipelines.',
        el: 'Δημιουργία και διαχείριση των CI/CD pipelines.',
      },
    ],
    stack: ['GatsbyJS', 'React', 'Redux', 'Mapbox GL', 'Netlify', 'AWS Lambda'],
  },
  otto: {
    summary: {
      en:
        'Node.js microservices for the online shop otto.de, and the removal of jQuery from the shop.',
      de:
        'Node.js-Microservices für den Onlineshop otto.de und die Entfernung von jQuery aus dem Shop.',
      el:
        'Node.js microservices για το ηλεκτρονικό κατάστημα otto.de και αφαίρεση του jQuery από το κατάστημα.',
    },
    task: {
      en:
        'Work on otto.de, the online shop of the Otto Group, in a team of five JavaScript developers. The team worked with Scrum in two-week sprints.',
      de:
        'Arbeit an otto.de, dem Onlineshop der Otto Group, in einem Team von fünf JavaScript-Entwicklern. Das Team arbeitete mit Scrum in zweiwöchigen Sprints.',
      el:
        'Εργασία στο otto.de, το ηλεκτρονικό κατάστημα του Otto Group, σε ομάδα πέντε JavaScript developers. Η ομάδα δούλευε με Scrum, σε sprints δύο εβδομάδων.',
    },
    built: [
      {
        en: 'Several Node.js microservices with Express.js and MongoDB.',
        de: 'Mehrere Node.js-Microservices mit Express.js und MongoDB.',
        el: 'Διάφορα Node.js microservices με Express.js και MongoDB.',
      },
      {
        en:
          'A scaffolding tool based on Yeoman. It generates the base of a new Node.js microservice.',
        de:
          'Ein Scaffolding-Tool auf Basis von Yeoman. Es erzeugt das Grundgerüst eines neuen Node.js-Microservice.',
        el:
          'Ένα εργαλείο scaffolding βασισμένο στο Yeoman. Παράγει τη βάση ενός νέου Node.js microservice.',
      },
      {
        en: 'jQuery removed from the e-shop and replaced by native JavaScript.',
        de:
          'jQuery aus dem E-Shop entfernt und durch natives JavaScript ersetzt.',
        el:
          'Αφαίρεση του jQuery από το e-shop και αντικατάστασή του με native JavaScript.',
      },
    ],
    stack: [
      'Node.js (ES6)',
      'Express.js',
      'MongoDB',
      'Yeoman',
      'HTML5',
      'Sass',
      'Grunt',
    ],
  },
  sinnerschrader: {
    summary: {
      en:
        'Two projects through the agency SinnerSchrader: a living style guide for ERGO and the CMS frontend of Volkswagen.',
      de:
        'Zwei Projekte über die Agentur SinnerSchrader: ein Living Style Guide für ERGO und das CMS-Frontend von Volkswagen.',
      el:
        'Δύο έργα μέσω του agency SinnerSchrader: ένα living style guide για την ERGO και το frontend του CMS της Volkswagen.',
    },
    task: {
      en:
        'Two assignments through the agency SinnerSchrader in Hamburg. One was for the ERGO insurance group, the other for Volkswagen.',
      de:
        'Zwei Aufträge über die Agentur SinnerSchrader in Hamburg. Einer war für die ERGO Versicherungsgruppe, der andere für Volkswagen.',
      el:
        'Δύο αναθέσεις μέσω του agency SinnerSchrader στο Αμβούργο. Η μία ήταν για τον ασφαλιστικό όμιλο ERGO, η άλλη για τη Volkswagen.',
    },
    built: [
      {
        en:
          'ERGO: a living style guide (a style guide made of the real components) based on React.js components, and a single-page application.',
        de:
          'ERGO: ein Living Style Guide (ein Styleguide aus den echten Komponenten) auf Basis von React.js-Komponenten und eine Single-Page-Anwendung.',
        el:
          'ERGO: ένα living style guide (οδηγός στυλ φτιαγμένος από τα πραγματικά components) βασισμένο σε React.js components, και μια single-page εφαρμογή.',
      },
      {
        en:
          'Volkswagen: migration and further development of the CMS (AEM) from Angular to reusable components with React, TypeScript and MobX.',
        de:
          'Volkswagen: Migration und Weiterentwicklung des CMS (AEM) von Angular zu wiederverwendbaren Komponenten mit React, TypeScript und MobX.',
        el:
          'Volkswagen: μετάβαση και περαιτέρω ανάπτυξη του CMS (AEM) από Angular σε επαναχρησιμοποιήσιμα components με React, TypeScript και MobX.',
      },
      {
        en:
          'Volkswagen: a Node.js pipeline that creates the documentation of the components automatically and uploads it to Confluence.',
        de:
          'Volkswagen: eine Node.js-Pipeline, die die Dokumentation der Komponenten automatisch erstellt und in Confluence hochlädt.',
        el:
          'Volkswagen: ένα Node.js pipeline που δημιουργεί αυτόματα την τεκμηρίωση των components και την ανεβάζει στο Confluence.',
      },
    ],
    stack: [
      'React',
      'Redux',
      'TypeScript',
      'MobX',
      'Node.js',
      'PostCSS (cssnext)',
      'Sass',
      'Webpack',
      'Jest',
      'Enzyme',
    ],
  },
  volkswagen: {
    summary: {
      en:
        'Migration of the Volkswagen CMS frontend from Angular to reusable React components.',
      de:
        'Migration des CMS-Frontends von Volkswagen von Angular zu wiederverwendbaren React-Komponenten.',
      el:
        'Μετάβαση του frontend του CMS της Volkswagen από Angular σε επαναχρησιμοποιήσιμα React components.',
    },
    task: {
      en:
        'The frontend of the Volkswagen CMS (AEM) was built with Angular. It was to move to an architecture of reusable components with React, TypeScript and MobX. The work was done through the agency SinnerSchrader.',
      de:
        'Das Frontend des Volkswagen-CMS (AEM) war mit Angular gebaut. Es sollte auf eine Architektur aus wiederverwendbaren Komponenten mit React, TypeScript und MobX umziehen. Die Arbeit lief über die Agentur SinnerSchrader.',
      el:
        'Το frontend του CMS της Volkswagen (AEM) ήταν γραμμένο σε Angular. Έπρεπε να περάσει σε αρχιτεκτονική επαναχρησιμοποιήσιμων components με React, TypeScript και MobX. Η εργασία έγινε μέσω του agency SinnerSchrader.',
    },
    built: [
      {
        en:
          'Migration and further development of the CMS frontend as reusable components in React, TypeScript and MobX.',
        de:
          'Migration und Weiterentwicklung des CMS-Frontends als wiederverwendbare Komponenten in React, TypeScript und MobX.',
        el:
          'Μετάβαση και περαιτέρω ανάπτυξη του frontend του CMS ως επαναχρησιμοποιήσιμα components σε React, TypeScript και MobX.',
      },
      {
        en:
          'A Node.js pipeline that creates the documentation of the components automatically and uploads it to the Volkswagen Confluence.',
        de:
          'Eine Node.js-Pipeline, die die Dokumentation der Komponenten automatisch erstellt und in das Confluence von Volkswagen hochlädt.',
        el:
          'Ένα Node.js pipeline που δημιουργεί αυτόματα την τεκμηρίωση των components και την ανεβάζει στο Confluence της Volkswagen.',
      },
      {
        en: 'Component tests with Jest and Enzyme.',
        de: 'Komponententests mit Jest und Enzyme.',
        el: 'Tests των components με Jest και Enzyme.',
      },
    ],
    stack: [
      'TypeScript',
      'React',
      'MobX',
      'Node.js',
      'Sass',
      'Angular',
      'Backbone',
      'Jest',
      'Enzyme',
    ],
  },
  xing: {
    summary: {
      en:
        'The new start page of XING on a React stack, with a complete redesign of the feed.',
      de:
        'Die neue Startseite von XING auf einem React-Stack, mit komplettem Redesign des Feeds.',
      el:
        'Η νέα αρχική σελίδα του XING σε React stack, με πλήρη επανασχεδιασμό του feed.',
    },
    task: {
      en:
        'XING rebuilt its start page on a new stack (React and Redux) and redesigned the feed completely. A further assignment covered new features in user onboarding and in the profile section.',
      de:
        'XING baute seine Startseite auf einem neuen Stack (React und Redux) neu und gestaltete den Feed komplett um. Ein weiterer Auftrag umfasste neue Features im Onboarding der Benutzer und im Profilbereich.',
      el:
        'Το XING ξανάχτισε την αρχική του σελίδα σε νέο stack (React και Redux) και επανασχεδίασε πλήρως το feed. Μια ακόμη ανάθεση αφορούσε νέα features στο onboarding των χρηστών και στο προφίλ.',
    },
    built: [
      {
        en:
          'The new XING start page with React and Redux, and the redesigned feed.',
        de:
          'Die neue XING-Startseite mit React und Redux und der neu gestaltete Feed.',
        el:
          'Η νέα αρχική σελίδα του XING με React και Redux, και το επανασχεδιασμένο feed.',
      },
      {
        en: 'Reusable components in the company-wide component library.',
        de:
          'Wiederverwendbare Komponenten in der unternehmensweiten Komponentenbibliothek.',
        el:
          'Επαναχρησιμοποιήσιμα components στη βιβλιοθήκη components όλης της εταιρείας.',
      },
      {
        en: 'Performance optimisation: better web vitals and metrics.',
        de: 'Performance-Optimierung: bessere Web Vitals und Metriken.',
        el: 'Βελτιστοποίηση επιδόσεων: καλύτερα web vitals και μετρικές.',
      },
      {
        en:
          'Lead of a team of three frontend engineers in the Startpage team. Coaching of the developers in React, Redux and modern frontend practices.',
        de:
          'Leitung eines Teams von drei Frontend-Engineers im Startpage-Team. Coaching der Entwickler in React, Redux und modernen Frontend-Praktiken.',
        el:
          'Καθοδήγηση ομάδας τριών frontend engineers στην ομάδα Startpage. Coaching των developers σε React, Redux και σύγχρονες πρακτικές frontend.',
      },
      {
        en: 'New features in user onboarding and in the profile section.',
        de: 'Neue Features im Onboarding der Benutzer und im Profilbereich.',
        el: 'Νέα features στο onboarding των χρηστών και στο προφίλ.',
      },
      {
        en:
          'Maintenance of an older Python/Django application and its migration to React.',
        de:
          'Wartung einer älteren Python/Django-Anwendung und ihre Migration zu React.',
        el:
          'Συντήρηση μιας παλαιότερης εφαρμογής Python/Django και μετάβασή της σε React.',
      },
    ],
    stack: [
      'React',
      'Redux',
      'GraphQL (Apollo Client)',
      'CSS3',
      'Flow',
      'Jest',
      'Enzyme',
    ],
  },
  zalando: {
    summary: {
      en:
        'Prototype of a template library with reusable React components for the content marketing of Zalando.',
      de:
        'Prototyp einer Template-Bibliothek mit wiederverwendbaren React-Komponenten für das Content-Marketing von Zalando.',
      el:
        'Πρωτότυπο μιας βιβλιοθήκης templates με επαναχρησιμοποιήσιμα React components για το content marketing της Zalando.',
    },
    task: {
      en:
        'The content marketing department builds landing pages. It needed a template library for them, with responsive layouts and images.',
      de:
        'Die Content-Marketing-Abteilung baut Landingpages. Sie brauchte dafür eine Template-Bibliothek mit responsiven Layouts und Bildern.',
      el:
        'Το τμήμα content marketing φτιάχνει landing pages. Χρειαζόταν για αυτές μια βιβλιοθήκη templates, με responsive layouts και εικόνες.',
    },
    built: [
      {
        en:
          'A prototype of the template library, made of reusable React components.',
        de:
          'Ein Prototyp der Template-Bibliothek aus wiederverwendbaren React-Komponenten.',
        el:
          'Ένα πρωτότυπο της βιβλιοθήκης templates, από επαναχρησιμοποιήσιμα React components.',
      },
      {
        en: 'Responsive layouts and responsive images for the landing pages.',
        de: 'Responsive Layouts und responsive Bilder für die Landingpages.',
        el: 'Responsive layouts και responsive εικόνες για τις landing pages.',
      },
    ],
    stack: [
      'React',
      'JavaScript (ES6)',
      'Sass (SCSS)',
      'HTML5',
      'CSS3',
      'Gulp',
    ],
  },
}

const projectIds = projects.map(({ id }) => id)

// The new project pages are longer than the screen, like the home page
const isLongPage = basePath =>
  basePath === '/' ||
  projectIds.some(id => basePath.replace(/\/$/, '') === `/projects/${id}`)

module.exports = {
  isLongPage,
  labels,
  olderProjects,
  projectIds,
  projects,
}
