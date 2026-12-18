// Contenu du site en français (fidèle au CV).
import {
  CONTACT,
  Content,
  CV_FILES,
  frenchTypography,
  LOGOS,
  PHOTOS,
  STACKS,
  STRIP_LOGOS,
} from './content';

const FR_RAW: Content = {
  lang: 'fr',
  meta: {
    homeTitle: 'Malek Hassouna | Ingénieur IA générative et IA agentique',
    cvTitle: 'CV de Malek Hassouna | Ingénieur IA générative',
    legalTitle: 'Mentions légales | Malek Hassouna',
    notFoundTitle: 'Page introuvable | Malek Hassouna',
    description:
      'Malek Hassouna, ingénieur IA générative, IA agentique et data science à Toulouse : systèmes multi-agents LLM, RAG, mise en production. Disponible en CDI.',
    ogLocale: 'fr_FR',
  },

  profile: {
    ...CONTACT,
    title: 'Ingénieur IA générative et IA agentique',
    pitch:
      'Je conçois et mets en production des systèmes multi-agents à base de LLM, de l’architecture RAG jusqu’à l’industrialisation sur une infrastructure distribuée.',
    statusLine: 'Disponible immédiatement · CDI',
    contract: 'CDI en IA générative, IA agentique ou Data Science',
    city: 'Toulouse',
    mobility: 'mobile dans toute la France',
    cv: { file: CV_FILES.fr, size: '121 Ko' },
    portrait: { ...PHOTOS.portrait, alt: 'Portrait de Malek Hassouna en costume' },
  },

  sections: [
    { id: 'about', label: 'Profil' },
    { id: 'experience', label: 'Expérience' },
    { id: 'case-study', label: 'Étude de cas' },
    { id: 'projects', label: 'Projets' },
    { id: 'skills', label: 'Compétences' },
    { id: 'education', label: 'Formation' },
    { id: 'contact', label: 'Contact' },
  ],

  keyFigures: [
    { value: '2', label: 'microservices LLM multi-agents mis en production' },
    { value: '6', label: 'LLM comparés par benchmark pour choisir les modèles' },
    { value: '3', label: 'stages en entreprise, en France et en Tunisie' },
    {
      value: 'Bac+6',
      label: 'Mastère Spécialisé VALDOM, Toulouse <span class="nw">INP-ENSEEIHT</span>',
    },
  ],

  logoStrip: { title: 'Là où j’ai travaillé, étudié et collaboré', logos: STRIP_LOGOS },

  about: {
    headline: 'Des LLM fiables, de la conception à la production',
    paragraphs: [
      'Ingénieur en technologies de l’information et de la communication (ENIT, option Data Science), je suis spécialisé en IA générative, IA agentique, machine learning et data science. Je suis également diplômé du Mastère Spécialisé VALDOM, consacré aux données massives et à l’intelligence artificielle, de Toulouse <span class="nw">INP-ENSEEIHT</span> et de l’IRT <span class="nw">Saint-Exupéry</span>.',
      'Mon terrain : les LLM qui doivent produire un résultat fiable. Des agents spécialisés pour la rédaction, la relecture, le jugement et la vérification, une recherche hybride web et vectorielle, une évaluation par <span class="nw">LLM-as-a-judge</span>, puis l’industrialisation avec Celery, Redis, Docker et la CI/CD.',
      'Je cherche une équipe où l’IA générative sort du prototype pour servir de vrais utilisateurs.',
    ],
  },

  quickFacts: [
    {
      icon: 'briefcase',
      label: 'Poste recherché',
      value: 'CDI en IA générative, IA agentique ou Data Science',
    },
    { icon: 'calendar', label: 'Disponibilité', value: 'Immédiate' },
    { icon: 'map-pin', label: 'Localisation', value: 'Toulouse, mobile dans toute la France' },
    {
      icon: 'graduation',
      label: 'Diplômes',
      value: 'Ingénieur ENIT, Mastère Spécialisé VALDOM (Toulouse INP-ENSEEIHT)',
    },
    { icon: 'globe', label: 'Langues', value: 'Français C1, anglais professionnel, arabe natif' },
  ],

  experiences: [
    {
      role: 'Ingénieur IA générative, stage de fin d’études',
      company: 'Groupe Adonis',
      logo: LOGOS.adonis,
      period: 'Avril 2026 – Septembre 2026',
      duration: '6 mois',
      place: 'Toulouse, France',
      context:
        'Plateforme NSICA-IA : ouvrages pédagogiques et évaluations générés par LLM, intégrés à l’ERP métier SICA.',
      highlights: [
        'Conçu, développé et mis en production <strong>deux microservices LLM multi-agents</strong> : <strong class="nw">Generation-Ouvrage</strong> (référentiels PDF de Titres Professionnels et BTS vers des ouvrages pédagogiques sourcés et illustrés) et <strong class="nw">Generation-Evaluation</strong> (évaluations, QCM, formats ludiques).',
        'Orchestré des agents spécialisés (rédaction, relecture, juge, vérification) avec sorties structurées Pydantic, <strong>RAG hybride</strong> (web par niveaux de confiance et Qdrant), <strong class="nw">LLM-as-a-judge</strong> inter-modèles et vérification des faits par citation contrôlée ; modèles choisis par un <strong>benchmark de 6 LLM</strong>.',
        'Industrialisé l’exécution asynchrone et distribuée (<strong>Celery, Redis</strong>) : répartiteur de campagnes, admission mémoire, idempotence, file des échecs ; rendu PDF ReportLab ; déploiement <strong>Docker</strong> sur VM Proxmox, <strong>CI/CD GitLab</strong> et tests automatisés.',
      ],
      stack: STACKS.adonis,
      caseStudy: 'case-study',
    },
    {
      role: 'Ingénieur IA et développement full-stack, stage de fin d’études',
      company: 'EY Tunisie',
      logo: LOGOS.ey,
      period: 'Février 2025 – Juillet 2025',
      duration: '6 mois',
      place: 'Tunis, Tunisie',
      context:
        'EY Talent Finder : plateforme de recrutement intelligente, du dépôt du CV à l’évaluation technique des candidats.',
      highlights: [
        'Conçu et développé la plateforme en <strong>Clean Architecture</strong> : API REST <strong>.NET 8</strong> (C#), <strong>Angular</strong>, SQL Server et <strong>microservices IA FastAPI</strong>.',
        'Automatisé le parsing des CV (NLP) et le <strong>matching sémantique</strong> candidat-offre (embeddings, similarité cosinus) : <strong>1,2 s par CV</strong>, <strong>moins de 100 ms</strong> par appariement.',
        'Développé la <strong>génération de tests techniques par LLM</strong> (Gemini 1.5 Flash, retenu face à GPT-4 et LLaMA) et leur notation sémantique.',
        'Sécurisé la plateforme (authentification <strong>JWT</strong>, rôles, tests surveillés) et <strong>livré 85 % du périmètre</strong> en 5 sprints Scrum avec <strong>CI/CD Azure DevOps</strong>.',
      ],
      stack: STACKS.ey,
    },
    {
      role: 'Stage ingénieur',
      company: 'B2M-IT',
      logo: LOGOS.b2m,
      period: 'Juillet 2024 – Août 2024',
      duration: '2 mois',
      place: 'Tunis, Tunisie',
      context: 'Module Achats pour Microsoft Dynamics 365 Business Central.',
      highlights: [
        'Standardisé un module Achats et préparé sa publication sur la place de marché <strong>Microsoft AppSource</strong>.',
      ],
      stack: ['Dynamics 365 Business Central', 'Langage AL', 'Git', 'Azure DevOps'],
    },
  ],

  caseStudy: {
    name: 'NSICA-IA',
    company: 'Groupe Adonis',
    period: 'Avril – Septembre 2026',
    headline: 'Des référentiels officiels aux ouvrages pédagogiques, générés et vérifiés par LLM',
    intro:
      'Plateforme du Groupe Adonis intégrée à l’ERP métier SICA. Pendant mon stage de fin d’études, j’ai conçu, développé et mis en production deux microservices LLM multi-agents.',
    services: [
      {
        name: 'Generation-Ouvrage',
        text: 'Transforme des référentiels officiels PDF (Titres Professionnels, BTS) en ouvrages pédagogiques sourcés et illustrés.',
      },
      {
        name: 'Generation-Evaluation',
        text: 'En dérive des évaluations, des QCM et des formats ludiques.',
      },
    ],
    flow: {
      input: { title: 'Référentiel officiel PDF', detail: 'Titres Professionnels, BTS' },
      orchestration: [
        { title: 'API FastAPI' },
        {
          title: 'Celery + Redis',
          detail: 'répartiteur de campagnes, admission mémoire, idempotence, file des échecs',
        },
      ],
      agents: [
        { title: 'Agent de rédaction' },
        { title: 'Agent de relecture' },
        { title: 'Agent juge', detail: 'LLM-as-a-judge inter-modèles' },
        { title: 'Agent de vérification', detail: 'vérification des faits par citation contrôlée' },
      ],
      knowledge: {
        title: 'RAG hybride',
        detail: 'recherche web par niveaux de confiance + base vectorielle Qdrant',
      },
      outputs: [
        { title: 'Ouvrage pédagogique', detail: 'PDF sourcé et illustré (ReportLab)' },
        { title: 'Évaluations', detail: 'QCM et formats ludiques' },
      ],
      target: 'ERP métier SICA',
    },
    models: STACKS.models,
    infra: ['Docker', 'VM Proxmox', 'GitLab CI/CD', 'PostgreSQL', 'Tests automatisés'],
    points: [
      {
        icon: 'shield',
        title: 'Fiabilité des contenus',
        text: 'Un agent juge s’appuyant sur un autre modèle (<span class="nw">LLM-as-a-judge</span> inter-modèles), une vérification des faits par citation contrôlée et des sorties structurées validées avec Pydantic.',
      },
      {
        icon: 'search',
        title: 'RAG hybride',
        text: 'Recherche web par niveaux de confiance des sources, combinée à une base vectorielle Qdrant.',
      },
      {
        icon: 'layers',
        title: 'Exécution distribuée',
        text: 'Tâches asynchrones Celery et Redis : répartiteur de campagnes, admission mémoire, idempotence et file des échecs.',
      },
      {
        icon: 'git-branch',
        title: 'Industrialisation',
        text: 'Conteneurs Docker sur VM Proxmox, CI/CD GitLab, tests automatisés et rendu PDF avec ReportLab.',
      },
    ],
  },

  projects: [
    {
      title: 'Assistant multi-agents d’aide au diagnostic clinique',
      year: '2025 – 2026',
      partners: [
        { name: 'ENSEEIHT', logo: LOGOS.enseeiht },
        { name: 'Thales', logo: LOGOS.thales },
      ],
      domain: 'Santé · IA agentique',
      icon: 'pulse',
      summary:
        'Système multi-agents LLM avec RAG pour assister le diagnostic médical à partir de la description du patient.',
      stack: STACKS.diagnosis,
      featured: true,
      steps: [
        { title: 'Description du patient' },
        {
          title: 'Agents LLM + RAG',
          detail: 'LangChain / CrewAI, GPT-4 / Mistral, PubMed, LlamaIndex',
        },
        { title: 'Aide au diagnostic', detail: 'API FastAPI' },
      ],
    },
    {
      title: 'Système de prédiction de l’octroi de crédit',
      year: '2024',
      partners: [{ name: 'ENIT', logo: LOGOS.enit }],
      domain: 'Finance · Big Data',
      icon: 'trending',
      summary:
        'Prédiction du statut d’un prêt avec PySpark et le machine learning, interface <span class="nw">Angular-Python</span> et supervision avec la stack ELK.',
      stack: STACKS.credit,
    },
    {
      title: 'Simulation de voiture autonome par apprentissage par renforcement',
      year: '2024',
      partners: [{ name: 'ENIT', logo: LOGOS.enit }],
      domain: 'Mobilité · Apprentissage par renforcement',
      icon: 'car',
      summary:
        'Agent de conduite autonome fondé sur le <span class="nw">Q-Learning</span> et NEAT, adapté à des environnements routiers complexes.',
      stack: ['Apprentissage par renforcement', 'Q-Learning', 'NEAT', 'Python'],
    },
    {
      title: 'Aorte+ : outil de segmentation d’IRM cardiaques',
      year: '2023',
      partners: [{ name: 'ENIT', logo: LOGOS.enit }, { name: 'Imageens' }],
      domain: 'Santé · Imagerie médicale',
      icon: 'scan',
      summary:
        'Application web Django de segmentation automatique d’IRM cardiaques, avec traitement par lots et authentification.',
      stack: ['Django', 'Segmentation d’images', 'IRM cardiaque'],
    },
  ],

  skills: [
    {
      name: 'IA générative et agents',
      icon: 'sparkles',
      lines: [
        {
          items: [
            'LLM (Claude, GPT, Mistral, Gemini)',
            'RAG hybride',
            'Systèmes multi-agents',
            'LLM-as-a-judge',
            'Vérification des faits',
            'Sorties structurées (Pydantic)',
            'Claude Code',
            'LangChain',
            'CrewAI',
            'Hugging Face',
          ],
        },
      ],
    },
    {
      name: 'Évaluation et recherche',
      icon: 'chart',
      lines: [
        { items: ['Benchmark de LLM', 'Embeddings', 'Similarité cosinus', ...STACKS.evaluation] },
      ],
    },
    { name: 'Systèmes distribués et MLOps', icon: 'server', lines: [{ items: STACKS.mlops }] },
    {
      name: 'Machine learning et données',
      icon: 'database',
      lines: [
        { label: 'Machine learning', items: STACKS.ml },
        { label: 'Bases de données', items: STACKS.databases },
      ],
    },
    {
      name: 'Développement',
      icon: 'code',
      lines: [
        { label: 'Langages', items: STACKS.languages },
        { label: 'Frameworks et plateformes', items: STACKS.frameworks },
        { label: 'Bibliothèques', items: STACKS.libraries },
      ],
    },
  ],

  education: [
    {
      school: 'Toulouse INP-ENSEEIHT & IRT Saint-Exupéry',
      degree:
        'Mastère Spécialisé Valorisation des Données Massives et Intelligence Artificielle (VALDOM)',
      period: '2025 – 2026',
      place: 'Toulouse, France',
      logos: [LOGOS.enseeiht, LOGOS.irt],
      links: [
        { label: 'Toulouse INP-ENSEEIHT', url: 'https://www.enseeiht.fr/fr' },
        { label: 'IRT Saint-Exupéry', url: 'https://www.irt-saintexupery.com/fr' },
      ],
    },
    {
      school: 'École Nationale d’Ingénieurs de Tunis (ENIT)',
      degree:
        'Diplôme d’ingénieur en Technologies de l’Information et de la Communication, option Data Science',
      period: '2022 – 2025',
      place: 'Tunis, Tunisie',
      logos: [LOGOS.enit],
    },
    {
      school: 'Institut Préparatoire aux Études d’Ingénieurs de Tunis (IPEIT)',
      degree: 'Cycle préparatoire Mathématiques-Physique',
      period: '2020 – 2022',
      place: 'Tunis, Tunisie',
      logos: [LOGOS.ipeit],
    },
  ],

  graduationPhoto: {
    ...PHOTOS.graduation,
    alt: 'Malek Hassouna en toque et étole, diplôme en main, sur la scène de l’ENIT',
    caption: 'Remise du diplôme national d’ingénieur, ENIT',
  },

  languages: [
    { name: 'Français', level: 'C1', detail: 'TCF-TP, niveau avancé' },
    { name: 'Anglais', level: 'Pro', detail: 'Niveau professionnel' },
    { name: 'Arabe', level: 'Natif', detail: 'Langue maternelle' },
    { name: 'Allemand', level: 'A2', detail: 'Niveau élémentaire' },
  ],

  associations: [
    { period: '2023 – 2024', role: 'Président', org: 'IEEE Computer Society ENIT' },
    { period: '2022 – 2025', role: 'Membre senior', org: 'IEEE ENIT' },
    { period: '2022 – 2025', role: 'Membre senior', org: 'G2FOSS' },
  ],

  legal: {
    title: 'Mentions légales',
    updated: 'Dernière mise à jour : décembre 2026',
    sections: [
      {
        title: 'Éditeur du site',
        paragraphs: [
          'Ce site est le portfolio personnel de <strong>Malek Hassouna</strong>, particulier, domicilié à Toulouse (France), qui en est aussi le directeur de la publication.',
          'Contact : <strong>malekhassouna30@gmail.com</strong>',
        ],
      },
      { title: 'Hébergement', paragraphs: ['{hosting}'] },
      {
        title: 'Propriété intellectuelle',
        paragraphs: [
          'Les textes, les photographies et le CV publiés sur ce site appartiennent à Malek Hassouna. Toute reproduction sans autorisation est interdite.',
          'Les logos des entreprises, des écoles et des partenaires restent la propriété de leurs titulaires respectifs ; ils servent uniquement à identifier les organisations citées dans le parcours.',
        ],
      },
      {
        title: 'Données personnelles et cookies',
        paragraphs: [
          'Ce site ne dépose aucun cookie et n’utilise aucun outil de mesure d’audience ni de publicité.',
          'Le choix du thème clair ou sombre est enregistré uniquement dans votre navigateur (stockage local) ; il n’est jamais transmis.',
          'Les informations envoyées par le formulaire de contact (nom, e-mail, entreprise et message) servent uniquement à répondre à votre demande. Elles transitent par l’API du site, hébergée par <strong>Vercel Inc.</strong> (440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis ; serveurs à Paris), qui ne les enregistre pas, puis me sont transmises par e-mail via <strong>Gmail</strong> (Google). Je les conserve dans ma messagerie au plus 12 mois, et elles ne sont jamais vendues ni cédées.',
          'Ces prestataires sont des sociétés américaines certifiées au cadre de protection des données UE–États-Unis (Data Privacy Framework).',
          'Pour limiter les envois abusifs, votre adresse IP est gardée en mémoire une heure au plus, sans être enregistrée ; l’hébergeur de l’API peut conserver brièvement des journaux techniques (dont l’adresse IP) pour la sécurité du service.',
          'Conformément au RGPD, vous pouvez demander l’accès, la rectification ou la suppression de vos données en écrivant à l’adresse ci-dessus, et adresser une réclamation à la CNIL (cnil.fr).',
        ],
      },
    ],
  },

  ui: {
    skipLink: 'Aller au contenu',
    newTab: '(nouvel onglet)',
    backToTop: 'Revenir en haut de la page',
    nav: {
      homeLabel: 'Malek Hassouna, retour à l’accueil',
      tagline: 'IA générative · IA agentique',
      menuLabel: 'Navigation principale',
      cv: 'Mon CV',
      toDark: 'Passer au thème sombre',
      toLight: 'Passer au thème clair',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      langGroup: 'Langue du site',
      langNames: { fr: 'Français', en: 'English' },
    },
    hero: {
      downloadCv: 'Télécharger mon CV',
      contact: 'Me contacter',
      socials: 'Me retrouver en ligne',
      emailMe: 'M’écrire un e-mail',
      chipSchool: {
        title: 'Mastère Spécialisé VALDOM',
        sub: 'Toulouse INP-ENSEEIHT',
        logo: LOGOS.enseeiht,
      },
      chipXp: {
        title: '2 microservices LLM en production',
        sub: 'Groupe Adonis · NSICA-IA',
        logo: LOGOS.adonis,
      },
    },
    logoStrip: 'Entreprises, partenaire industriel et écoles',
    about: { eyebrow: 'Profil', brief: 'En bref', fullCv: 'Consulter le CV complet' },
    experience: {
      eyebrow: 'Expérience',
      title: 'Expérience professionnelle',
      lead: 'De l’ERP à l’IA générative en production : trois stages en entreprise, du plus récent au plus ancien.',
      tech: 'Technologies utilisées',
      caseStudyLink: 'Voir l’étude de cas NSICA-IA',
    },
    caseStudy: {
      eyebrow: 'Étude de cas',
      microservice: 'Microservice',
      live: 'En production',
      columns: ['Entrée', 'Orchestration', 'Agents spécialisés', 'Sorties'],
      models: 'Modèles',
      modelsNote: 'retenus à l’issue d’un benchmark de 6 LLM',
      infra: 'Socle',
      points: 'Points clés',
      diagramCaption:
        'Architecture de NSICA-IA : un référentiel officiel PDF est pris en charge par une API FastAPI et des tâches Celery et Redis, puis traité par des agents spécialisés (rédaction, relecture, juge, vérification) appuyés sur un RAG hybride ; les ouvrages PDF et les évaluations produits sont intégrés à l’ERP SICA.',
    },
    projects: {
      eyebrow: 'Projets',
      title: 'Projets académiques',
      lead: 'Des projets menés avec des écoles et des industriels, de la santé à la conduite autonome.',
      steps: 'Fonctionnement',
      partners: 'Partenaires',
    },
    skills: {
      eyebrow: 'Compétences',
      title: 'Compétences techniques',
      lead: 'De la conception d’agents LLM à leur exploitation en production, en passant par l’évaluation et la donnée.',
    },
    education: {
      eyebrow: 'Formation',
      title: 'Formation et parcours',
      lead: 'Un diplôme d’ingénieur en TIC (option Data Science) à Tunis, complété par une spécialisation en IA et données massives à Toulouse.',
      languages: 'Langues',
      associations: 'Vie associative',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Travaillons ensemble',
      lead: 'Je recherche un <strong>CDI en IA générative, IA agentique ou Data Science</strong>. Disponible immédiatement, basé à Toulouse et mobile dans toute la France.',
      email: 'E-mail',
      copy: 'Copier',
      copied: 'Copiée',
      copyAria: 'Copier l’adresse e-mail',
      copiedAria: 'Adresse e-mail copiée',
      location: 'Localisation',
      formTitle: 'Écrivez-moi',
      required: 'Les champs marqués d’un astérisque (*) sont obligatoires.',
      name: 'Nom',
      emailLabel: 'E-mail',
      company: 'Entreprise',
      optional: '(facultatif)',
      message: 'Message',
      nameError: 'Indiquez votre nom.',
      emailError: 'Indiquez une adresse e-mail valide, pour que je puisse vous répondre.',
      messageError: 'Votre message doit contenir au moins 10 caractères.',
      honeypot: 'Ne pas remplir ce champ',
      submit: 'Envoyer le message',
      sending: 'Envoi en cours…',
      sentTitle: 'Message envoyé',
      sentText:
        'Merci, votre message est bien arrivé. Je vous réponds au plus vite à l’adresse indiquée.',
      sendAnother: 'Envoyer un autre message',
      errorInvalid: 'Certains champs sont à corriger.',
      errorRateLimited:
        'Vous avez envoyé plusieurs messages en peu de temps. Réessayez dans une heure, ou écrivez-moi directement à',
      errorUnavailable:
        'L’envoi n’a pas abouti. Réessayez dans un instant, ou écrivez-moi directement à',
      privacy: 'Vos informations servent uniquement à vous répondre.',
      privacyLink: 'En savoir plus',
    },
    footer: {
      tagline:
        'Ingénieur IA générative et IA agentique. Disponible immédiatement pour un CDI, à Toulouse et partout en France.',
      siteMap: 'Plan du site',
      navigation: 'Navigation',
      cv: 'CV',
      cvOnline: 'Consulter en ligne',
      cvDownload: 'Télécharger le PDF',
      rights: 'Tous droits réservés.',
      builtWith: 'Conçu et développé avec Angular.',
      legal: 'Mentions légales',
    },
    legal: {
      eyebrow: 'Informations légales',
      hostingPending:
        'Les coordonnées de l’hébergeur seront indiquées lors de la mise en ligne du site.',
    },
    notFound: {
      eyebrow: 'Erreur 404',
      title: 'Cette page est introuvable',
      text: 'L’adresse est peut-être incorrecte, ou la page a été déplacée. Vous pouvez revenir à l’accueil ou consulter directement mon CV.',
      home: 'Revenir à l’accueil',
      cv: 'Voir mon CV',
    },
    cv: {
      back: 'Retour au portfolio',
      eyebrow: 'Curriculum vitae',
      title: 'CV de Malek Hassouna',
      subtitle: 'Ingénieur IA générative et IA agentique · version française, une page',
      download: 'Télécharger le PDF',
      openTab: 'Ouvrir dans un onglet',
      iframeTitle: 'CV de Malek Hassouna (PDF)',
      mobileTitle: 'CV au format PDF',
      mobileText: 'Sur mobile, le CV s’ouvre dans la visionneuse de votre appareil.',
      open: 'Ouvrir le CV',
      downloadShort: 'Télécharger',
      pdfNewTab: '(PDF, nouvel onglet)',
    },
  },
};

/** Contenu français avec espaces insécables avant « : ; ! ? » */
export const FR: Content = frenchTypography(FR_RAW);
