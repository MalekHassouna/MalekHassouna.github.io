// Structure du contenu du site, identique pour chaque langue.
// Un fichier par langue (fr.ts, en.ts) remplit cette structure :
// c'est aussi le format que renverra plus tard l'API Node.js + MongoDB.
//
// Les champs marqués « html » acceptent seulement <strong> et <span class="nw"> (mot insécable).

import type { IconName } from '../shared/icon/icons';

export type Lang = 'fr' | 'en';

/** Pages du site ; 'notFound' pour toute adresse inconnue */
export type Page = 'home' | 'cv' | 'legal' | 'notFound';

/** Adresse de chaque page dans chaque langue */
export const PAGE_PATHS: Record<Exclude<Page, 'notFound'>, Record<Lang, string>> = {
  home: { fr: '/', en: '/en' },
  cv: { fr: '/cv', en: '/en/cv' },
  legal: { fr: '/mentions-legales', en: '/en/legal-notice' },
};

/**
 * Adresse publique du site (GitHub Pages), sans « / » final.
 * Elle active les balises canonical, hreflang, og:url et og:image (adresses absolues).
 * Mise à jour aussi : public/robots.txt et public/sitemap.xml.
 */
export const SITE_URL = 'https://malekhassouna.github.io';

/**
 * Adresse de l'API en production (Vercel). En développement, le site appelle /api
 * sur son propre serveur, qui relaie vers l'API locale (proxy.conf.json).
 * Le script scripts/postbuild-pages.mjs la lit pour autoriser ce seul domaine (CSP).
 */
export const API_URL = 'https://malekhassouna-api.vercel.app';

/** Image d'aperçu des partages (LinkedIn, messageries), 1200 × 630 */
export const OG_IMAGES: Record<Lang, string> = {
  fr: 'og/malek-hassouna-fr.png',
  en: 'og/malek-hassouna-en.png',
};

/**
 * Hébergeur du site, obligatoire dans les mentions légales (loi pour la confiance
 * dans l'économie numérique, art. 6). Adresse publiée dans la déclaration de
 * confidentialité de GitHub (aucun numéro de téléphone n'y est publié).
 */
export const HOSTING = {
  name: 'GitHub, Inc. (GitHub Pages)',
  address: '88 Colin P. Kelly Jr. St., San Francisco, CA 94107, USA',
  website: 'https://github.com',
};

export interface Logo {
  src: string;
  /** Nom de l'organisation (texte alternatif quand le nom n'est pas écrit à côté) */
  name: string;
  width: number;
  height: number;
}

export interface Photo {
  /** Chemin sans suffixe : les fichiers -420.webp et -680.webp existent */
  base: string;
  alt: string;
  width: number;
  height: number;
}

export interface Experience {
  role: string;
  company: string;
  logo: Logo;
  period: string;
  duration: string;
  /** Ville et pays du poste */
  place: string;
  context: string;
  highlights: string[]; // html
  stack: string[];
  /** Ancre de l'étude de cas détaillée, si elle existe */
  caseStudy?: string;
}

export interface Project {
  title: string;
  year: string;
  partners: { name: string; logo?: Logo }[];
  domain: string;
  icon: IconName;
  summary: string;
  stack: string[];
  featured?: boolean;
  steps?: { title: string; detail?: string }[];
}

export interface SkillGroup {
  name: string;
  icon: IconName;
  lines: { label?: string; items: string[] }[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  place: string;
  logos: Logo[];
  links?: { label: string; url: string }[];
}

export interface FlowNode {
  title: string;
  detail?: string;
}

export interface Content {
  lang: Lang;
  meta: {
    homeTitle: string;
    cvTitle: string;
    legalTitle: string;
    notFoundTitle: string;
    description: string;
    ogLocale: string;
  };
  profile: {
    name: string;
    initials: string;
    title: string;
    pitch: string;
    statusLine: string;
    contract: string;
    city: string;
    mobility: string;
    email: string;
    github: string;
    githubHandle: string;
    linkedin: string;
    /** CV PDF dans la langue de la page, avec son poids affiché à côté du lien */
    cv: { file: string; size: string };
    portrait: Photo;
  };
  sections: { id: string; label: string }[];
  keyFigures: { value: string; label: string }[];
  logoStrip: { title: string; logos: Logo[] };
  about: { headline: string; paragraphs: string[] };
  quickFacts: { icon: IconName; label: string; value: string }[];
  experiences: Experience[];
  caseStudy: {
    name: string;
    company: string;
    period: string;
    headline: string;
    intro: string;
    services: { name: string; text: string }[];
    flow: {
      input: FlowNode;
      orchestration: FlowNode[];
      agents: FlowNode[];
      knowledge: FlowNode;
      outputs: FlowNode[];
      target: string;
    };
    models: string[];
    infra: string[];
    points: { icon: IconName; title: string; text: string }[];
  };
  projects: Project[];
  skills: SkillGroup[];
  education: Education[];
  graduationPhoto: Photo & { caption: string };
  languages: { name: string; level: string; detail: string }[];
  /** Mentions légales : paragraphes html ; {hosting} est remplacé par l'hébergeur */
  legal: { title: string; updated: string; sections: { title: string; paragraphs: string[] }[] };
  associations: { period: string; role: string; org: string }[];
  ui: {
    skipLink: string;
    newTab: string;
    backToTop: string;
    nav: {
      homeLabel: string;
      tagline: string;
      menuLabel: string;
      cv: string;
      toDark: string;
      toLight: string;
      openMenu: string;
      closeMenu: string;
      langGroup: string;
      langNames: Record<Lang, string>;
    };
    hero: {
      downloadCv: string;
      contact: string;
      socials: string;
      emailMe: string;
      /** Badges posés sur la photo, avec le logo de l'école et de l'entreprise */
      chipSchool: { title: string; sub: string; logo: Logo };
      chipXp: { title: string; sub: string; logo: Logo };
    };
    logoStrip: string;
    about: { eyebrow: string; brief: string; fullCv: string };
    experience: {
      eyebrow: string;
      title: string;
      lead: string;
      tech: string;
      caseStudyLink: string;
    };
    caseStudy: {
      eyebrow: string;
      microservice: string;
      live: string;
      columns: [string, string, string, string];
      models: string;
      modelsNote: string;
      infra: string;
      points: string;
      diagramCaption: string;
    };
    projects: { eyebrow: string; title: string; lead: string; steps: string; partners: string };
    skills: { eyebrow: string; title: string; lead: string };
    education: {
      eyebrow: string;
      title: string;
      lead: string;
      languages: string;
      associations: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      lead: string; // html
      email: string;
      copy: string;
      copied: string;
      copyAria: string;
      copiedAria: string;
      location: string;
      formTitle: string;
      required: string;
      name: string;
      emailLabel: string;
      company: string;
      optional: string;
      message: string;
      nameError: string;
      emailError: string;
      messageError: string;
      /** Libellé du champ piège anti-robots (invisible) */
      honeypot: string;
      submit: string;
      sending: string;
      sentTitle: string;
      sentText: string;
      sendAnother: string;
      errorInvalid: string;
      /** Suivi de l'adresse e-mail de secours */
      errorRateLimited: string;
      /** Suivi de l'adresse e-mail de secours */
      errorUnavailable: string;
      privacy: string;
      privacyLink: string;
    };
    footer: {
      tagline: string;
      siteMap: string;
      navigation: string;
      cv: string;
      cvOnline: string;
      cvDownload: string;
      rights: string;
      builtWith: string;
      legal: string;
    };
    legal: { eyebrow: string; hostingPending: string };
    notFound: { eyebrow: string; title: string; text: string; home: string; cv: string };
    cv: {
      back: string;
      eyebrow: string;
      title: string;
      subtitle: string;
      download: string;
      openTab: string;
      iframeTitle: string;
      mobileTitle: string;
      mobileText: string;
      open: string;
      downloadShort: string;
      pdfNewTab: string;
    };
  };
}

/* ---------- Données communes aux deux langues ---------- */

export const LOGOS = {
  adonis: { src: 'logos/adonis.webp', name: 'Groupe Adonis', width: 124, height: 160 },
  ey: { src: 'logos/ey.webp', name: 'EY', width: 158, height: 160 },
  b2m: { src: 'logos/b2m-it.webp', name: 'B2M-IT', width: 323, height: 160 },
  thales: { src: 'logos/thales.svg', name: 'Thales', width: 764, height: 100 },
  enseeiht: { src: 'logos/enseeiht.webp', name: 'Toulouse INP-ENSEEIHT', width: 301, height: 72 },
  irt: { src: 'logos/irt-saint-exupery.webp', name: 'IRT Saint-Exupéry', width: 355, height: 160 },
  enit: { src: 'logos/enit.webp', name: 'ENIT', width: 100, height: 105 },
  ipeit: { src: 'logos/ipeit.webp', name: 'IPEIT', width: 260, height: 160 },
} satisfies Record<string, Logo>;

export const CONTACT = {
  name: 'Malek Hassouna',
  initials: 'MH',
  email: 'malekhassouna30@gmail.com',
  github: 'https://github.com/MalekHassouna',
  githubHandle: 'MalekHassouna',
  linkedin: 'https://www.linkedin.com/in/malek-hassouna-7a3713247/',
};

/** CV en PDF (dossier public/documents : ne pas nommer un dossier comme une route).
 *  Le nom du fichier est celui que le recruteur verra en le téléchargeant. */
export const CV_FILES = {
  fr: 'documents/CV_Malek_Hassouna_Ingenieur_IA_FR.pdf',
  en: 'documents/Resume_Malek_Hassouna_AI_Engineer_EN.pdf',
};

/** Identifiants des sections : les mêmes dans les deux langues (liens partageables) */
export const SECTION_IDS = [
  'about',
  'experience',
  'case-study',
  'projects',
  'skills',
  'education',
  'contact',
] as const;

export const PHOTOS = {
  portrait: { base: 'images/malek-hassouna-portrait', width: 680, height: 850 },
  graduation: { base: 'images/malek-hassouna-diplome-enit', width: 680, height: 850 },
};

/** Bandeau de logos sous le hero : entreprises, partenaire industriel, écoles */
export const STRIP_LOGOS: Logo[] = [
  LOGOS.adonis,
  LOGOS.ey,
  LOGOS.b2m,
  LOGOS.thales,
  LOGOS.enseeiht,
  LOGOS.irt,
  LOGOS.enit,
  LOGOS.ipeit,
];

/** Listes de technologies identiques dans les deux langues */
export const STACKS = {
  adonis: [
    'Python',
    'FastAPI',
    'Pydantic',
    'Celery',
    'Redis',
    'PostgreSQL',
    'Qdrant',
    'Docker',
    'GitLab CI',
    'Claude',
    'GPT',
    'Mistral',
  ],
  ey: [
    'C#',
    '.NET 8',
    'Angular',
    'TypeScript',
    'Python',
    'FastAPI',
    'SQL Server',
    'Sentence-Transformers',
    'Gemini',
    'JWT',
    'Docker',
    'Azure DevOps',
  ],
  diagnosis: ['LangChain', 'CrewAI', 'OpenAI GPT-4', 'Mistral', 'PubMed', 'LlamaIndex', 'FastAPI'],
  credit: ['PySpark', 'Python', 'Angular', 'API REST', 'ELK Stack'],
  models: ['Claude', 'GPT', 'Mistral'],
  mlops: [
    'FastAPI',
    'Celery',
    'Redis',
    'Flower',
    'Docker Compose',
    'GitLab CI/CD',
    'pytest',
    'Linux',
    'Proxmox',
    'Azure DevOps',
  ],
  ml: ['NumPy', 'Pandas', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'PySpark'],
  databases: ['PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB'],
  languages: ['Python', 'C', 'C++', 'C#', 'TypeScript', 'PL/SQL', 'AL'],
  frameworks: ['Angular', 'Django', 'Node.js', '.NET'],
  libraries: ['ReportLab', 'Graphviz', 'Matplotlib'],
  evaluation: ['Hit@K', 'MRR', 'NDCG', 'Qdrant'],
};

/**
 * Typographie française : espace insécable avant « : ; ! ? » et à l'intérieur des guillemets,
 * pour qu'aucune ponctuation ne se retrouve seule en début de ligne.
 * Appliquée à toutes les chaînes du contenu français (les URL ne sont pas touchées).
 */
export function frenchTypography<T>(value: T): T {
  if (typeof value === 'string') {
    return (
      value
        .replace(/ ([:;!?»])/g, ' $1')
        .replace(/« /g, '« ')
        .replace(/ – /g, ' – ')
        // nombre et unité inséparables : « 85 % », « 1,2 s », « 100 ms », « 6 LLM »
        .replace(/(\d) (%|s\b|ms\b|LLM\b)/g, '$1\u00a0$2') as T
    );
  }
  if (Array.isArray(value)) return value.map((v) => frenchTypography(v)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, frenchTypography(v)])) as T;
  }
  return value;
}
