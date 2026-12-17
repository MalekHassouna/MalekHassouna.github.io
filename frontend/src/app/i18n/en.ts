// Site content in English (faithful translation of the French CV).
import { CONTACT, Content, CV_FILES, LOGOS, PHOTOS, STACKS, STRIP_LOGOS } from './content';

export const EN: Content = {
  lang: 'en',
  meta: {
    homeTitle: 'Malek Hassouna | Generative AI & Agentic AI Engineer',
    cvTitle: 'Malek Hassouna’s CV | Generative AI Engineer',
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
    contract: 'permanent role in Generative AI, Agentic AI or Data Science',
    city: 'Toulouse',
    mobility: 'open to relocation anywhere in France',
    // The English CV is on its way: until then, the French PDF is offered
    cv: { file: CV_FILES.fr, inThisLanguage: false, size: '117 KB' },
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
      value: 'Permanent role (CDI) in Generative AI, Agentic AI or Data Science',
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
      context:
        'NSICA-IA platform: LLM-generated training books and assessments, integrated into the SICA business ERP.',
      highlights: [
        'Designed, built and shipped to production <strong>two LLM multi-agent microservices</strong>: <strong class="nw">Generation-Ouvrage</strong> turns official PDF curricula (French vocational qualifications and BTS) into sourced, illustrated training books, and <strong class="nw">Generation-Evaluation</strong> derives assessments, multiple-choice quizzes and gamified formats from them.',
        'Specialized agents (writing, review, judge, verification) with Pydantic structured outputs, <strong>hybrid RAG</strong> (web and Qdrant), cross-model <strong class="nw">LLM-as-a-judge</strong> and fact-checking through controlled citations; model selection through a <strong>benchmark of 6 LLMs</strong>.',
        'Industrialization: asynchronous, distributed execution (<strong>Celery, Redis</strong>), PDF rendering with ReportLab, <strong>Docker</strong> deployment on a Proxmox VM with <strong>GitLab CI/CD</strong> and automated tests.',
      ],
      stack: STACKS.adonis,
      caseStudy: 'case-study',
    },
    {
      role: 'Final-year internship',
      company: 'EY Tunisia',
      logo: LOGOS.ey,
      period: 'February 2025 – July 2025',
      duration: '6 months',
      context: 'EY Talent Finder, an intelligent recruitment platform.',
      highlights: [
        'Résumé analysis, <strong>embeddings</strong> and <strong>similarity</strong> scoring for candidate–job matching.',
        'Continuous integration and delivery (<strong>CI/CD</strong>).',
      ],
      stack: STACKS.ey,
    },
    {
      role: 'Engineering internship',
      company: 'B2M-IT',
      logo: LOGOS.b2m,
      period: 'July 2024 – August 2024',
      duration: '2 months',
      context: 'Purchasing module for Microsoft Dynamics 365 Business Central.',
      highlights: [
        'Standardized the Purchasing module and prepared its publication on the <strong>Microsoft AppSource</strong> marketplace.',
      ],
      stack: ['Dynamics 365 Business Central', 'AL language', 'Git', 'Azure DevOps'],
    },
  ],

  caseStudy: {
    name: 'NSICA-IA',
    company: 'Groupe Adonis',
    period: 'April – September 2026',
    headline: 'From official curricula to training books, generated and verified by LLMs',
    intro:
      'A Groupe Adonis platform integrated into the SICA business ERP. During my final-year internship, I designed, built and shipped two LLM multi-agent microservices to production.',
    services: [
      {
        name: 'Generation-Ouvrage',
        text: 'Turns official PDF curricula (French vocational qualifications and BTS) into sourced, illustrated training books.',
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
          detail: 'campaign dispatcher, memory admission, idempotency, dead-letter queue',
        },
      ],
      agents: [
        { title: 'Writing agent' },
        { title: 'Review agent' },
        { title: 'Judge agent', detail: 'cross-model LLM-as-a-judge' },
        { title: 'Verification agent', detail: 'fact-checking through controlled citations' },
      ],
      knowledge: {
        title: 'Hybrid RAG',
        detail: 'trust-ranked web search + Qdrant vector database',
      },
      outputs: [
        { title: 'Training book', detail: 'sourced, illustrated PDF (ReportLab)' },
        { title: 'Assessments', detail: 'quizzes and gamified formats' },
      ],
      target: 'SICA business ERP',
    },
    models: STACKS.models,
    infra: ['Docker', 'Proxmox VM', 'GitLab CI/CD', 'PostgreSQL', 'Automated tests'],
    points: [
      {
        icon: 'shield',
        title: 'Content reliability',
        text: 'A judge agent backed by a different model (cross-model <span class="nw">LLM-as-a-judge</span>), fact-checking through controlled citations, and structured outputs validated with Pydantic.',
      },
      {
        icon: 'search',
        title: 'Hybrid RAG',
        text: 'Web search ranked by source trust levels, combined with a Qdrant vector database.',
      },
      {
        icon: 'layers',
        title: 'Distributed execution',
        text: 'Asynchronous Celery and Redis tasks: campaign dispatcher, memory admission, idempotency and dead-letter queue.',
      },
      {
        icon: 'git-branch',
        title: 'Industrialization',
        text: 'Docker containers on a Proxmox VM, GitLab CI/CD, automated tests and PDF rendering with ReportLab.',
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
            'LLMs (Claude, GPT, Mistral)',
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
      name: 'Evaluation & retrieval',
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
        'Engineering degree in Information and Communication Technologies, Data Science track',
      period: '2022 – 2025',
      place: 'Tunis, Tunisia',
      logos: [LOGOS.enit],
    },
    {
      school: 'Preparatory Institute for Engineering Studies of Tunis (IPEIT)',
      degree: 'Two-year preparatory program in Mathematics and Physics',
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
    { name: 'English', level: 'Pro', detail: 'Professional proficiency' },
    { name: 'Arabic', level: 'Native', detail: 'Mother tongue' },
    { name: 'German', level: 'A2', detail: 'Elementary' },
  ],

  associations: [
    { period: '2023 – 2024', role: 'President of the Computer Society chapter', org: 'IEEE ENIT' },
    { period: '2022 – 2025', role: 'Senior member', org: 'IEEE ENIT' },
    { period: '2022 – 2025', role: 'Senior member', org: 'G2FOSS' },
  ],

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
      downloadCv: 'Download my CV (FR)',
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
      modelsNote: 'selected after benchmarking 6 LLMs',
      infra: 'Infrastructure',
      points: 'Key points',
      diagramCaption:
        'NSICA-IA architecture: an official PDF curriculum is handled by a FastAPI service and Celery and Redis tasks, then processed by specialized agents (writing, review, judge, verification) grounded in hybrid RAG; the resulting PDF training books and assessments are integrated into the SICA ERP.',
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
      associations: 'Student organizations',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Let’s work together',
      lead: 'I am looking for a <strong>permanent role in Generative AI, Agentic AI or Data Science</strong>. Available now, based in Toulouse and open to relocation anywhere in France.',
      email: 'Email',
      copy: 'Copy',
      copied: 'Copied',
      copyAria: 'Copy email address',
      copiedAria: 'Email address copied',
      location: 'Location',
      formTitle: 'Send me a message',
      required: 'Fields marked with an asterisk (*) are required.',
      name: 'Name',
      company: 'Company',
      optional: '(optional)',
      message: 'Message',
      nameError: 'Please enter your name.',
      messageError: 'Your message must be at least 10 characters long.',
      submit: 'Send message',
      note: 'Your email app opens with the message ready to send.',
      fallback: 'If your email app did not open, write to me directly at',
      subject: 'Portfolio contact',
    },
    footer: {
      tagline:
        'Generative AI & Agentic AI Engineer. Available now for a permanent role, in Toulouse and anywhere in France.',
      siteMap: 'Site map',
      navigation: 'Navigation',
      cv: 'CV',
      cvOnline: 'View online',
      cvDownload: 'Download PDF (French)',
      rights: 'All rights reserved.',
      builtWith: 'Designed and built with Angular.',
    },
    cv: {
      back: 'Back to portfolio',
      eyebrow: 'Curriculum vitae',
      title: 'Malek Hassouna’s CV',
      subtitle: 'Generative AI & Agentic AI Engineer · one page',
      notice:
        'The English version of my CV is on its way. In the meantime, the PDF below is in French.',
      download: 'Download PDF (French)',
      openTab: 'Open in a new tab',
      iframeTitle: 'Malek Hassouna’s CV (PDF, French)',
      mobileTitle: 'CV in PDF format',
      mobileText: 'On mobile, the CV opens in your device’s viewer.',
      open: 'Open the CV',
      downloadShort: 'Download',
      pdfNewTab: '(PDF, opens in a new tab)',
    },
  },
};
