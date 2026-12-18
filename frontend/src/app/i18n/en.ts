// Site content in English (faithful to the English CV).
import { CONTACT, Content, CV_FILES, LOGOS, PHOTOS, STACKS, STRIP_LOGOS } from './content';

export const EN: Content = {
  lang: 'en',
  meta: {
    homeTitle: 'Malek Hassouna | Generative AI & Agentic AI Engineer',
    cvTitle: 'Malek Hassouna’s CV | Generative AI Engineer',
    legalTitle: 'Legal notice | Malek Hassouna',
    notFoundTitle: 'Page not found | Malek Hassouna',
    description:
      'Malek Hassouna, Generative AI, Agentic AI and Data Science engineer in Toulouse, France: LLM multi-agent systems, RAG, production. Available now.',
    ogLocale: 'en_GB',
  },

  profile: {
    ...CONTACT,
    title: 'Generative AI & Agentic AI Engineer',
    pitch:
      'I design and ship LLM-based multi-agent systems to production, from RAG architecture to industrialization on distributed infrastructure.',
    statusLine: 'Available now · Permanent role',
    contract: 'permanent full-time role in Generative AI, Agentic AI or Data Science',
    city: 'Toulouse',
    mobility: 'open to relocation anywhere in France',
    cv: { file: CV_FILES.en, size: '120 KB' },
    portrait: { ...PHOTOS.portrait, alt: 'Portrait of Malek Hassouna in a suit' },
  },

  sections: [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'case-study', label: 'Case study' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],

  keyFigures: [
    { value: '2', label: 'LLM multi-agent microservices shipped to production' },
    { value: '6', label: 'LLMs benchmarked to select the models' },
    { value: '3', label: 'industry internships, in France and Tunisia' },
    { value: '6 years', label: 'of higher education, incl. an Advanced Master’s in AI' },
  ],

  logoStrip: { title: 'Where I have worked, studied and collaborated', logos: STRIP_LOGOS },

  about: {
    headline: 'Reliable LLMs, from design to production',
    paragraphs: [
      'An engineer in Information and Communication Technologies (ENIT, Data Science track), I specialize in generative AI, agentic AI, machine learning and data science. I also hold the VALDOM Advanced Master’s degree in big data and artificial intelligence from Toulouse <span class="nw">INP-ENSEEIHT</span> and IRT <span class="nw">Saint-Exupéry</span>.',
      'My focus: LLMs that must deliver reliable results. Specialized agents for writing, reviewing, judging and verification, hybrid web and vector search, <span class="nw">LLM-as-a-judge</span> evaluation, then industrialization with Celery, Redis, Docker and CI/CD.',
      'I am looking for a team where generative AI moves beyond the prototype to serve real users.',
    ],
  },

  quickFacts: [
    {
      icon: 'briefcase',
      label: 'Looking for',
      value: 'Permanent full-time role in Generative AI, Agentic AI or Data Science',
    },
    { icon: 'calendar', label: 'Availability', value: 'Immediate' },
    { icon: 'map-pin', label: 'Location', value: 'Toulouse, open to relocation across France' },
    {
      icon: 'graduation',
      label: 'Degrees',
      value: 'Engineering degree (ENIT), VALDOM Advanced Master’s (Toulouse INP-ENSEEIHT)',
    },
    { icon: 'globe', label: 'Languages', value: 'French C1, professional English, native Arabic' },
  ],

  experiences: [
    {
      role: 'Generative AI Engineer, final-year internship',
      company: 'Groupe Adonis',
      logo: LOGOS.adonis,
      period: 'April 2026 – September 2026',
      duration: '6 months',
      place: 'Toulouse, France',
      context:
        'NSICA-IA platform: LLM-generated course books and assessments, integrated into the SICA business ERP.',
      highlights: [
        'Designed, built and deployed <strong>two LLM multi-agent microservices</strong> to production: <strong class="nw">Generation-Ouvrage</strong> (turns official PDF curricula for French vocational qualifications and BTS diplomas into sourced, illustrated course books) and <strong class="nw">Generation-Evaluation</strong> (assessments, MCQs, gamified formats).',
        'Orchestrated specialized agents (writing, review, judge, verification) with Pydantic structured outputs, <strong>hybrid RAG</strong> (trust-tiered web search and Qdrant), cross-model <strong class="nw">LLM-as-a-judge</strong> and citation-based fact-checking; selected models through a <strong class="nw">6-LLM benchmark</strong>.',
        'Engineered asynchronous, distributed execution (<strong>Celery, Redis</strong>): campaign dispatcher, memory-aware admission, idempotency and dead-letter queue; PDF rendering with ReportLab; <strong>Docker</strong> deployment on Proxmox VMs with <strong>GitLab CI/CD</strong> and automated tests.',
      ],
      stack: STACKS.adonis,
      caseStudy: 'case-study',
    },
    {
      role: 'AI & Full-Stack Engineer, final-year internship',
      company: 'EY Tunisia',
      logo: LOGOS.ey,
      period: 'February 2025 – July 2025',
      duration: '6 months',
      place: 'Tunis, Tunisia',
      context:
        'EY Talent Finder: AI-powered recruitment platform, from CV upload to candidate technical assessment.',
      highlights: [
        'Designed and built the platform following <strong>Clean Architecture</strong>: <strong>.NET 8</strong> REST API (C#), <strong>Angular</strong>, SQL Server and <strong>FastAPI AI microservices</strong>.',
        'Automated CV parsing (NLP) and <strong>semantic candidate–job matching</strong> (embeddings, cosine similarity): <strong>1.2 s per CV</strong> and <strong>under 100 ms per match</strong>.',
        'Developed <strong>LLM-based generation of technical tests</strong> (Gemini 1.5 Flash, selected over GPT-4 and LLaMA) with semantic scoring of answers.',
        'Secured the platform (<strong>JWT</strong> authentication, role-based access, proctored tests) and <strong>delivered 85% of the scope</strong> over 5 Scrum sprints with <strong>Azure DevOps CI/CD</strong>.',
      ],
      stack: STACKS.ey,
    },
    {
      role: 'Engineering internship',
      company: 'B2M-IT',
      logo: LOGOS.b2m,
      period: 'July 2024 – August 2024',
      duration: '2 months',
      place: 'Tunis, Tunisia',
      context: 'Purchasing module for Microsoft Dynamics 365 Business Central.',
      highlights: [
        'Standardized a purchasing module and prepared its release on the <strong>Microsoft AppSource</strong> marketplace.',
      ],
      stack: ['Dynamics 365 Business Central', 'AL language', 'Git', 'Azure DevOps'],
    },
  ],

  caseStudy: {
    name: 'NSICA-IA',
    company: 'Groupe Adonis',
    period: 'April – September 2026',
    headline: 'From official curricula to course books, generated and verified by LLMs',
    intro:
      'A Groupe Adonis platform integrated into the SICA business ERP. During my final-year internship, I designed, built and deployed two LLM multi-agent microservices to production.',
    services: [
      {
        name: 'Generation-Ouvrage',
        text: 'Turns official PDF curricula for French vocational qualifications and BTS diplomas into sourced, illustrated course books.',
      },
      {
        name: 'Generation-Evaluation',
        text: 'Derives assessments, multiple-choice quizzes and gamified formats from them.',
      },
    ],
    flow: {
      input: { title: 'Official PDF curriculum', detail: 'French vocational qualifications, BTS' },
      orchestration: [
        { title: 'FastAPI service' },
        {
          title: 'Celery + Redis',
          detail: 'campaign dispatcher, memory-aware admission, idempotency, dead-letter queue',
        },
      ],
      agents: [
        { title: 'Writing agent' },
        { title: 'Review agent' },
        { title: 'Judge agent', detail: 'cross-model LLM-as-a-judge' },
        { title: 'Verification agent', detail: 'citation-based fact-checking' },
      ],
      knowledge: {
        title: 'Hybrid RAG',
        detail: 'trust-tiered web search + Qdrant vector database',
      },
      outputs: [
        { title: 'Course book', detail: 'sourced, illustrated PDF (ReportLab)' },
        { title: 'Assessments', detail: 'quizzes and gamified formats' },
      ],
      target: 'SICA business ERP',
    },
    models: STACKS.models,
    infra: ['Docker', 'Proxmox VMs', 'GitLab CI/CD', 'PostgreSQL', 'Automated tests'],
    points: [
      {
        icon: 'shield',
        title: 'Content reliability',
        text: 'A judge agent backed by a different model (cross-model <span class="nw">LLM-as-a-judge</span>), citation-based fact-checking, and structured outputs validated with Pydantic.',
      },
      {
        icon: 'search',
        title: 'Hybrid RAG',
        text: 'Trust-tiered web search, combined with a Qdrant vector database.',
      },
      {
        icon: 'layers',
        title: 'Distributed execution',
        text: 'Asynchronous Celery and Redis tasks: campaign dispatcher, memory-aware admission, idempotency and dead-letter queue.',
      },
      {
        icon: 'git-branch',
        title: 'Industrialization',
        text: 'Docker containers on Proxmox VMs, GitLab CI/CD, automated tests and PDF rendering with ReportLab.',
      },
    ],
  },

  projects: [
    {
      title: 'Multi-agent assistant for clinical diagnosis support',
      year: '2025 – 2026',
      partners: [
        { name: 'ENSEEIHT', logo: LOGOS.enseeiht },
        { name: 'Thales', logo: LOGOS.thales },
      ],
      domain: 'Healthcare · Agentic AI',
      icon: 'pulse',
      summary:
        'LLM multi-agent system with RAG that assists medical diagnosis from the patient’s description.',
      stack: STACKS.diagnosis,
      featured: true,
      steps: [
        { title: 'Patient description' },
        {
          title: 'LLM agents + RAG',
          detail: 'LangChain / CrewAI, GPT-4 / Mistral, PubMed, LlamaIndex',
        },
        { title: 'Diagnosis support', detail: 'FastAPI service' },
      ],
    },
    {
      title: 'Loan approval prediction system',
      year: '2024',
      partners: [{ name: 'ENIT', logo: LOGOS.enit }],
      domain: 'Finance · Big Data',
      icon: 'trending',
      summary:
        'Loan status prediction with PySpark and machine learning, an <span class="nw">Angular–Python</span> interface and ELK stack monitoring.',
      stack: STACKS.credit,
    },
    {
      title: 'Self-driving car simulation with reinforcement learning',
      year: '2024',
      partners: [{ name: 'ENIT', logo: LOGOS.enit }],
      domain: 'Mobility · Reinforcement learning',
      icon: 'car',
      summary:
        'Autonomous driving agent based on <span class="nw">Q-Learning</span> and NEAT, adapted to complex road environments.',
      stack: ['Reinforcement learning', 'Q-Learning', 'NEAT', 'Python'],
    },
    {
      title: 'Aorte+: cardiac MRI segmentation tool',
      year: '2023',
      partners: [{ name: 'ENIT', logo: LOGOS.enit }, { name: 'Imageens' }],
      domain: 'Healthcare · Medical imaging',
      icon: 'scan',
      summary:
        'Django web application for automatic cardiac MRI segmentation, with batch processing and authentication.',
      stack: ['Django', 'Image segmentation', 'Cardiac MRI'],
    },
  ],

  skills: [
    {
      name: 'Generative AI & agents',
      icon: 'sparkles',
      lines: [
        {
          items: [
            'LLMs (Claude, GPT, Mistral, Gemini)',
            'Hybrid RAG',
            'Multi-agent systems',
            'LLM-as-a-judge',
            'Fact-checking',
            'Structured outputs (Pydantic)',
            'Claude Code',
            'LangChain',
            'CrewAI',
            'Hugging Face',
          ],
        },
      ],
    },
    {
      name: 'Evaluation & research',
      icon: 'chart',
      lines: [
        { items: ['LLM benchmarking', 'Embeddings', 'Cosine similarity', ...STACKS.evaluation] },
      ],
    },
    { name: 'Distributed systems & MLOps', icon: 'server', lines: [{ items: STACKS.mlops }] },
    {
      name: 'Machine learning & data',
      icon: 'database',
      lines: [
        { label: 'Machine learning', items: STACKS.ml },
        { label: 'Databases', items: STACKS.databases },
      ],
    },
    {
      name: 'Software development',
      icon: 'code',
      lines: [
        { label: 'Languages', items: STACKS.languages },
        { label: 'Frameworks & platforms', items: STACKS.frameworks },
        { label: 'Libraries', items: STACKS.libraries },
      ],
    },
  ],

  education: [
    {
      school: 'Toulouse INP-ENSEEIHT & IRT Saint-Exupéry',
      degree:
        'Advanced Master’s (Mastère Spécialisé) in Big Data Valorization and Artificial Intelligence (VALDOM)',
      period: '2025 – 2026',
      place: 'Toulouse, France',
      logos: [LOGOS.enseeiht, LOGOS.irt],
      links: [
        { label: 'Toulouse INP-ENSEEIHT', url: 'https://www.enseeiht.fr/fr' },
        { label: 'IRT Saint-Exupéry', url: 'https://www.irt-saintexupery.com/fr' },
      ],
    },
    {
      school: 'National Engineering School of Tunis (ENIT)',
      degree:
        'Engineering degree (Master’s level) in Information and Communication Technologies, Data Science track',
      period: '2022 – 2025',
      place: 'Tunis, Tunisia',
      logos: [LOGOS.enit],
    },
    {
      school: 'Preparatory Institute for Engineering Studies of Tunis (IPEIT)',
      degree: 'Intensive preparatory program in Mathematics and Physics',
      period: '2020 – 2022',
      place: 'Tunis, Tunisia',
      logos: [LOGOS.ipeit],
    },
  ],

  graduationPhoto: {
    ...PHOTOS.graduation,
    alt: 'Malek Hassouna in cap and stole, diploma in hand, on the ENIT stage',
    caption: 'Receiving the national engineering diploma, ENIT',
  },

  languages: [
    { name: 'French', level: 'C1', detail: 'TCF-TP, advanced' },
    { name: 'English', level: 'Pro', detail: 'Professional working proficiency' },
    { name: 'Arabic', level: 'Native', detail: 'Mother tongue' },
    { name: 'German', level: 'A2', detail: 'Elementary' },
  ],

  associations: [
    { period: '2023 – 2024', role: 'Chair', org: 'IEEE Computer Society ENIT' },
    { period: '2022 – 2025', role: 'Senior member', org: 'IEEE ENIT' },
    { period: '2022 – 2025', role: 'Senior member', org: 'G2FOSS' },
  ],

  legal: {
    title: 'Legal notice',
    updated: 'Last updated: December 2026',
    sections: [
      {
        title: 'Publisher',
        paragraphs: [
          'This website is the personal portfolio of <strong>Malek Hassouna</strong>, a private individual based in Toulouse, France, who is also its publication director.',
          'Contact: <strong>malekhassouna30@gmail.com</strong>',
        ],
      },
      { title: 'Hosting', paragraphs: ['{hosting}'] },
      {
        title: 'Intellectual property',
        paragraphs: [
          'The texts, photographs and CV published on this website belong to Malek Hassouna. Any reproduction without permission is prohibited.',
          'Company, school and partner logos remain the property of their respective owners; they are only used to identify the organizations mentioned in my background.',
        ],
      },
      {
        title: 'Personal data and cookies',
        paragraphs: [
          'This website sets no cookies and uses no analytics or advertising tools.',
          'Your light or dark theme choice is stored only in your browser (local storage); it is never sent anywhere.',
          'Information sent through the contact form (name, email, company and message) is only used to reply to your request. It passes through the website API, hosted by <strong>Vercel Inc.</strong> (440 N Barranca Avenue #4133, Covina, CA 91723, United States; servers in Paris), which does not store it, and is then forwarded to me by email through <strong>Gmail</strong> (Google). I keep it in my mailbox for 12 months at most, and it is never sold or shared.',
          'These providers are US companies certified under the EU–U.S. Data Privacy Framework.',
          'To prevent abuse, your IP address is kept in memory for one hour at most, without being stored; the API host may briefly keep technical logs (including IP addresses) for security purposes.',
          'Under the GDPR, you can request access to, correction or deletion of your data by writing to the address above, and lodge a complaint with the CNIL, the French data protection authority (cnil.fr).',
        ],
      },
    ],
  },

  ui: {
    skipLink: 'Skip to content',
    newTab: '(opens in a new tab)',
    backToTop: 'Back to top',
    nav: {
      homeLabel: 'Malek Hassouna, back to home',
      tagline: 'Generative AI · Agentic AI',
      menuLabel: 'Main navigation',
      cv: 'My CV',
      toDark: 'Switch to dark theme',
      toLight: 'Switch to light theme',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      langGroup: 'Site language',
      langNames: { fr: 'Français', en: 'English' },
    },
    hero: {
      downloadCv: 'Download my CV',
      contact: 'Get in touch',
      socials: 'Find me online',
      emailMe: 'Send me an email',
      chipSchool: {
        title: 'VALDOM Advanced Master’s',
        sub: 'Toulouse INP-ENSEEIHT',
        logo: LOGOS.enseeiht,
      },
      chipXp: {
        title: '2 LLM microservices in production',
        sub: 'Groupe Adonis · NSICA-IA',
        logo: LOGOS.adonis,
      },
    },
    logoStrip: 'Companies, industry partner and schools',
    about: { eyebrow: 'About', brief: 'At a glance', fullCv: 'View the full CV' },
    experience: {
      eyebrow: 'Experience',
      title: 'Professional experience',
      lead: 'From ERP to generative AI in production: three industry internships, most recent first.',
      tech: 'Technologies used',
      caseStudyLink: 'Read the NSICA-IA case study',
    },
    caseStudy: {
      eyebrow: 'Case study',
      microservice: 'Microservice',
      live: 'In production',
      columns: ['Input', 'Orchestration', 'Specialized agents', 'Outputs'],
      models: 'Models',
      modelsNote: 'selected after benchmarking 6\u00a0LLMs',
      infra: 'Infrastructure',
      points: 'Key points',
      diagramCaption:
        'NSICA-IA architecture: an official PDF curriculum is handled by a FastAPI service and Celery and Redis tasks, then processed by specialized agents (writing, review, judge, verification) grounded in hybrid RAG; the resulting PDF course books and assessments are integrated into the SICA ERP.',
    },
    projects: {
      eyebrow: 'Projects',
      title: 'Academic projects',
      lead: 'Projects carried out with schools and industry partners, from healthcare to autonomous driving.',
      steps: 'How it works',
      partners: 'Partners',
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Technical skills',
      lead: 'From designing LLM agents to running them in production, through evaluation and data.',
    },
    education: {
      eyebrow: 'Education',
      title: 'Education and background',
      lead: 'An ICT engineering degree (Data Science track) in Tunis, complemented by a specialization in AI and big data in Toulouse.',
      languages: 'Languages',
      associations: 'Leadership & activities',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Let’s work together',
      lead: 'I am looking for a <strong>permanent full-time role in Generative AI, Agentic AI or Data Science</strong>. Available now, based in Toulouse and open to relocation anywhere in France.',
      email: 'Email',
      copy: 'Copy',
      copied: 'Copied',
      copyAria: 'Copy email address',
      copiedAria: 'Email address copied',
      location: 'Location',
      formTitle: 'Send me a message',
      required: 'Fields marked with an asterisk (*) are required.',
      name: 'Name',
      emailLabel: 'Email',
      company: 'Company',
      optional: '(optional)',
      message: 'Message',
      nameError: 'Please enter your name.',
      emailError: 'Please enter a valid email address so I can reply.',
      messageError: 'Your message must be at least 10 characters long.',
      honeypot: 'Leave this field empty',
      submit: 'Send message',
      sending: 'Sending…',
      sentTitle: 'Message sent',
      sentText:
        'Thank you, your message has arrived. I will reply as soon as possible to the address you provided.',
      sendAnother: 'Send another message',
      errorInvalid: 'Some fields need to be corrected.',
      errorRateLimited:
        'You have sent several messages in a short time. Please try again in an hour, or email me directly at',
      errorUnavailable:
        'Your message could not be sent. Please try again in a moment, or email me directly at',
      privacy: 'Your details are only used to reply to you.',
      privacyLink: 'Learn more',
    },
    footer: {
      tagline:
        'Generative AI & Agentic AI Engineer. Available now for a permanent role, in Toulouse and anywhere in France.',
      siteMap: 'Site map',
      navigation: 'Navigation',
      cv: 'CV',
      cvOnline: 'View online',
      cvDownload: 'Download PDF',
      rights: 'All rights reserved.',
      builtWith: 'Designed and built with Angular.',
      legal: 'Legal notice',
    },
    legal: {
      eyebrow: 'Legal information',
      hostingPending: 'Hosting provider details will be added when the website goes live.',
    },
    notFound: {
      eyebrow: 'Error 404',
      title: 'This page could not be found',
      text: 'The address may be wrong, or the page may have moved. You can go back to the home page or view my CV directly.',
      home: 'Back to home',
      cv: 'View my CV',
    },
    cv: {
      back: 'Back to portfolio',
      eyebrow: 'Curriculum vitae',
      title: 'Malek Hassouna’s CV',
      subtitle: 'Generative AI & Agentic AI Engineer · English version, one page',
      download: 'Download PDF',
      openTab: 'Open in a new tab',
      iframeTitle: 'Malek Hassouna’s CV (PDF)',
      mobileTitle: 'CV in PDF format',
      mobileText: 'On mobile, the CV opens in your device’s viewer.',
      open: 'Open the CV',
      downloadShort: 'Download',
      pdfNewTab: '(PDF, opens in a new tab)',
    },
  },
};
