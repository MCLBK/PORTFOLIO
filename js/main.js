/* ============================================================
   Brejnev KPELLY — Portfolio
   i18n (FR/EN) + icônes + interactions
   ============================================================ */
const translations = {
  fr: {
    "nav.home": "Accueil",
    "nav.projects": "Projets",
    "nav.blog": "Blog",
    "nav.about": "À propos",

    "a11y.skip": "Aller au contenu",
    "a11y.nav": "Navigation principale",
    "a11y.lang": "Langue",
    "a11y.theme": "Basculer le thème clair / sombre",
    "a11y.menu": "Ouvrir le menu",
    "a11y.top": "Retour en haut de page",
    "a11y.copy": "Copier l'adresse e-mail",
    "toast.copied": "Adresse e-mail copiée",
    "toast.copy_error": "Copie impossible — sélectionnez l'adresse manuellement",

    "hero.eyebrow": "Portfolio",
    "hero.status": "Ouvert aux opportunités",
    "hero.role": "Développeur IA ",
    "hero.intro": "Titulaire d'une Licence Professionnelle en Intelligence Artificielle à l'IFRI, je conçois des solutions concrètes, du modèle à l'application qui l'embarque. Machine learning, NLP, vision par ordinateur, analyse de données et prédiction.",
    "hero.cta_projects": "Voir les projets",
    "hero.cta_contact": "Me contacter",
    "hero.cta_cv": "Télécharger mon CV",
    "hero.email": "Email",
    "hero.phone": "Téléphone",
    "hero.location": "Localisation",
    "hero.location_value": "Abomey-Calavi, Bénin",
    "hero.github": "GitHub",
    "hero.linkedin": "LinkedIn",

    "stats.internships": "Stages en IA",
    "stats.projects": "Projets réalisés",
    "stats.award_value": "1ʳᵉ place",
    "stats.award": "Idéathon Sécurité Routière",

    "home.projects.title": "Projets récents",
    "home.projects.see_all": "Tous les projets",
    "home.experience.title": "Expérience",
    "home.skills.title": "Compétences",

    "cta.title": "Un projet en tête ?",
    "cta.title_accent": "Parlons-en.",
    "cta.desc": "Je suis ouvert aux stages, missions et collaborations en intelligence artificielle et en développement.",
    "cta.email": "Écrire un e-mail",

    "exp0.role": "Stagiaire en développement d'agents IA",
    "exp0.org": "PULSIA Group",
    "exp0.when": "2026",
    "exp0.desc": "Développement d'un agent IA dédié à la réservation de voyages.",

    "skills.tech": "Techniques",
    "skills.tools": "Outils",
    "skills.soft": "Savoir-être",
    "skills.lang": "Langues",

    "exp1.role": "Stagiaire Développeur IA",
    "exp1.org": "Ministère de l'Économie et des Finances, Cotonou",
    "exp1.when": "Mai 2025 – Août 2025",
    "exp1.desc": "Développement d'un système intelligent de gestion des missions officielles ; analyse et modélisation de données pour l'optimisation budgétaire ; intégration d'outils de prédiction des coûts en appui à la décision.",

    "exp2.role": "Stagiaire Développeur IA",
    "exp2.org": "Holding Bourjon Investment, Cotonou",
    "exp2.when": "Août 2024 – Septembre 2024",
    "exp2.desc": "Contribution à un chatbot intelligent pour une application de mentorat ; création d'une application de traitement automatique de factures ; entraînement d'un modèle de prédiction.",

    "projects.page_title": "Projets",
    "projects.intro": "Une sélection de systèmes que j'ai conçus, du prototype à l'application pour certains projets.",
    "projects.featured": "Projets phares",
    "projects.other": "Autres réalisations",
    "projects.link_code": "Code source",
    "projects.link_case": "Voir le détail",
    "projects.hackathons": "Hackathons & concours",
    "projects.certificates": "Certificats",
    "p.other2.domain": "Optimisation",
    "p.other4.domain": "Vision par ordinateur",

    "p.riceguard.title": "RiceGuard",
    "p.riceguard.role": "Détection de maladies du riz par vision par ordinateur",
    "p.riceguard.desc": "Application Android hors-ligne qui identifie les maladies foliaires du riz à partir d'une photo. Un CNN (MobileNetV2, transfert d'apprentissage) atteint 99 % de précision, converti en modèle TFLite de 3,3 Mo pour une inférence en 45 ms sur téléphone.",

    "p.tellme.title": "TellmE",
    "p.tellme.role": "Assistant documentaire par recherche augmentée (RAG)",
    "p.tellme.desc": "Application de dialogue avec ses propres documents (PDF, DOCX, TXT) : les réponses citent la page source exacte. Interface en streaming mot-par-mot, architecture découplée pour brancher un backend réel sans réécrire les composants.",

    "p.mef.title": "Assistant IA d'orientation",
    "p.mef.role": "Prototype d'orientation des stagiaires (FastAPI)",
    "p.mef.desc": "Conception d'un prototype d'orientation des candidats vers les structures pertinentes selon leur profil, avec une attention particulière à la pertinence et à la transparence des recommandations.",

    "p.ayestream.title": "AyeStream",
    "p.ayestream.role": "Marketplace SaaS de vente d'abonnements",
    "p.ayestream.desc": "Plateforme de vente d'abonnements streaming et outils IA, avec attribution automatique et sécurisée des comptes, paiement en ligne vérifié par signature, panneau d'administration complet.",

    "p.intrasys.title": "InTraSys",
    "p.intrasys.role": "Feux de signalisation intelligents pour la sécurité routière",
    "p.intrasys.desc": "Système de feux tricolores intelligents pensé pour fluidifier et sécuriser le trafic. Projet primé — 1ère place à l'Idéathon Sécurité Routière du C3E (UAC).",

    "p.eurusd.title": "Bot de trading EUR/USD",
    "p.eurusd.status": "En amélioration",
    "p.eurusd.role": "Système algorithmique en Python / MetaTrader 5",
    "p.eurusd.desc": "Système de trading combinant analyse de structure de marché, score de tendance composite, filtres anti faux-signaux et gestion du risque, affiné par des cycles successifs de backtesting.",

    "p.other1": "Système de résumé automatique de texte (NLP)",
    "p.other2": "Optimisation et planification automatique d'examens par modèle algorithmique",
    "p.other3": "Chatbot open source de questions-réponses",
    "p.other4": "Segmentation d'images et reconnaissance de caractères (vision par ordinateur)",
    "p.other5": "Prédiction du stade d'une maladie rénale chronique",

    "blog.page_title": "Blog",
    "blog.intro": "Des notes sur mes projets et ce que j'apprends en IA — les premiers articles arrivent bientôt.",
    "blog.empty.title": "Rien à lire ici pour l'instant",
    "blog.empty.desc": "Cette section accueillera bientôt des retours d'expérience sur mes projets (RiceGuard ainsi que d'autres.) et des notes techniques. Revenez prochainement, ou suivez mon GitHub pour voir ce qui est en cours.",
    "blog.empty.cta": "Voir mon GitHub",
    "blog.empty.cta2": "Découvrir les projets",
    "blog.soon": "Bientôt",

    "about.page_title": "À propos",
    "about.role": "Développeur IA",
    "about.p1": "Je suis titulaire d'une Licence Professionnelle en Intelligence Artificielle obtenue à l'Institut de Formation et de Recherche en Informatique (IFRI), à Abomey-Calavi. Passionné par l'IA et la technologie au sens large, j'utilise mes compétences en développement et en analyse de données pour construire des solutions concrètes et efficaces.",
    "about.p2": "Mon parcours combine formation académique et expériences pratiques : stages en développement IA dans un ministère et dans une entreprise d'investissement, participation à des hackathons, et plusieurs projets personnels menés du prototype jusqu'à la mise en production.",
    "about.education": "Formation",
    "about.experience": "Expérience professionnelle",
    "about.skills": "Compétences",
    "about.achievements": "Participations & distinctions",
    "about.interests": "Centres d'intérêt",
    "about.interests_value": "Musique, sport, lecture.",
    "about.research": "Intérêts de recherche",
    "about.research_value": "Machine Learning fiable, évaluation des modèles, robustesse des systèmes d'apprentissage, interprétabilité et IA responsable.",
    "about.beyond": "Au-delà du code",
    "about.contact_kicker": "Contact",
    "about.contact_title": "Travaillons ensemble",
    "about.contact_desc": "Pour un stage, une mission ou une collaboration en IA, écrivez-moi : je serai ravi d'échanger sur votre projet.",

    "edu1.title": "Licence Professionnelle en Intelligence Artificielle",
    "edu1.org": "Institut de Formation et de Recherche en Informatique (IFRI), Abomey-Calavi",
    "edu1.when": "2022 – 2025",
    "edu2.title": "Certificats Google (Coursera)",
    "edu2.org": "Foundations: Data, Data, Everywhere · Foundations of Digital Marketing and E-commerce",
    "edu2.when": "2026",
    "edu3.title": "Baccalauréat, série D",
    "edu3.org": "Collège Catholique Les Hibiscus, Parakou",
    "edu3.when": "2021 – 2022",
    "edu4.title": "Brevet d'Études du Premier Cycle (BEPC)",
    "edu4.org": "Collège Catholique Les Hibiscus, Parakou",
    "edu4.when": "2018 – 2019",
    "edu5.title": "Certificat d'Études Primaires (CEP)",
    "edu5.org": "École Primaire Catholique St Joseph d'Alaga, Parakou",
    "edu5.when": "2014 – 2015",

    "achv.winner": "Lauréat",
    "achv1.title": "Lauréat — Idéathon Sécurité Routière",
    "achv1.desc": "1ère place avec InTraSys, système de feux tricolores intelligents pensé pour fluidifier et sécuriser le trafic. Organisé par le C3E (Centre pour l'Employabilité et l'Entrepreneuriat de l'UAC) dans le cadre de l'Idéathon Sécurité Routière.",
    "achv2.title": "Hackathon IA 2025 — ASIN",
    "achv2.desc": "Conception d'une plateforme intégrant l'IA pour faciliter l'accès à l'information sur le foncier aux citoyens béninois.",

    "footer.rights": "Tous droits réservés.",
    "footer.built": "Site conçu et développé personnellement.",
    "footer.tagline": "Développeur IA — du modèle à l'application qui l'embarque.",
    "footer.nav": "Navigation",
    "footer.contact": "Contact"
  },

  en: {
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.blog": "Blog",
    "nav.about": "About",

    "a11y.skip": "Skip to content",
    "a11y.nav": "Main navigation",
    "a11y.lang": "Language",
    "a11y.theme": "Toggle light / dark theme",
    "a11y.menu": "Open menu",
    "a11y.top": "Back to top",
    "a11y.copy": "Copy email address",
    "toast.copied": "Email address copied",
    "toast.copy_error": "Couldn't copy — please select the address manually",

    "hero.eyebrow": "Portfolio",
    "hero.status": "Open to opportunities",
    "hero.role": "AI Developer & Software Engineer",
    "hero.intro": "Holder of a Professional Bachelor's degree in Artificial Intelligence from IFRI, I build practical solutions — from the model to the application that ships it. Machine learning, NLP, computer vision, data analysis and prediction.",
    "hero.cta_projects": "View projects",
    "hero.cta_contact": "Get in touch",
    "hero.cta_cv": "Download my CV",
    "hero.email": "Email",
    "hero.phone": "Phone",
    "hero.location": "Location",
    "hero.location_value": "Abomey-Calavi, Benin",
    "hero.github": "GitHub",
    "hero.linkedin": "LinkedIn",

    "stats.internships": "AI internships",
    "stats.projects": "Projects built",
    "stats.award_value": "1st place",
    "stats.award": "Road Safety Ideathon",

    "home.projects.title": "Recent projects",
    "home.projects.see_all": "All projects",
    "home.experience.title": "Experience",
    "home.skills.title": "Skills",

    "cta.title": "Have a project in mind?",
    "cta.title_accent": "Let's talk.",
    "cta.desc": "I'm open to internships, freelance work and collaborations in artificial intelligence and software development.",
    "cta.email": "Send an email",

    "exp0.role": "AI Agent Development Intern",
    "exp0.org": "PULSIA Group",
    "exp0.when": "2026",
    "exp0.desc": "Developed an AI agent dedicated to travel booking.",

    "skills.tech": "Technical",
    "skills.tools": "Tools",
    "skills.soft": "Soft skills",
    "skills.lang": "Languages",

    "exp1.role": "AI Developer Intern",
    "exp1.org": "Ministry of Economy and Finance, Cotonou",
    "exp1.when": "May 2025 – Aug 2025",
    "exp1.desc": "Built an intelligent system for managing official missions; analysed and modelled data for budget optimisation; integrated cost-prediction tools to support decision-making.",

    "exp2.role": "AI Developer Intern",
    "exp2.org": "Holding Bourjon Investment, Cotonou",
    "exp2.when": "Aug 2024 – Sep 2024",
    "exp2.desc": "Contributed to an intelligent chatbot for a mentoring application; built an automated invoice-processing application; trained a prediction model.",

    "projects.page_title": "Projects",
    "projects.intro": "A selection of systems I've designed and shipped, from research prototype to deployed application.",
    "projects.featured": "Featured projects",
    "projects.other": "Other work",
    "projects.link_code": "Source code",
    "projects.link_case": "See details",
    "projects.hackathons": "Hackathons & competitions",
    "projects.certificates": "Certificates",
    "p.other2.domain": "Optimization",
    "p.other4.domain": "Computer vision",

    "p.riceguard.title": "RiceGuard",
    "p.riceguard.role": "Rice leaf disease detection via computer vision",
    "p.riceguard.desc": "An offline Android app that identifies rice leaf diseases from a photo. A CNN (MobileNetV2, transfer learning) reaches 99% accuracy, converted to a 3.3 MB TFLite model for 45ms on-device inference.",

    "p.tellme.title": "TellmE",
    "p.tellme.role": "Retrieval-augmented document assistant (RAG)",
    "p.tellme.desc": "A chat app for talking to your own documents (PDF, DOCX, TXT), with answers citing the exact source page. Word-by-word streaming interface, decoupled architecture so a real backend can be plugged in without rewriting components.",

    "p.mef.title": "AI Orientation Assistant",
    "p.mef.role": "Intern orientation prototype (FastAPI)",
    "p.mef.desc": "Designed a prototype to guide applicants to relevant departments based on their profile, with a focus on recommendation relevance and transparency.",

    "p.ayestream.title": "AyeStream",
    "p.ayestream.role": "SaaS subscription marketplace",
    "p.ayestream.desc": "A marketplace for streaming and AI-tool subscriptions, with secure automatic account assignment, signature-verified online payment, and a full admin panel.",

    "p.intrasys.title": "InTraSys",
    "p.intrasys.role": "Smart traffic lights for road safety",
    "p.intrasys.desc": "An intelligent traffic-light system designed to ease and secure traffic flow. Award-winning — 1st place at C3E's (UAC) Road Safety Ideathon.",

    "p.eurusd.title": "EUR/USD trading bot",
    "p.eurusd.status": "In progress",
    "p.eurusd.role": "Algorithmic system in Python / MetaTrader 5",
    "p.eurusd.desc": "A trading system combining market-structure analysis, a composite trend score, no-trade filters and risk management, refined through successive rounds of backtesting.",

    "p.other1": "Automatic text summarisation system (NLP)",
    "p.other2": "Automatic exam scheduling optimisation via an algorithmic model",
    "p.other3": "Open-source question-answering chatbot",
    "p.other4": "Image segmentation and character recognition (computer vision)",
    "p.other5": "Chronic kidney disease stage prediction",

    "blog.page_title": "Blog",
    "blog.intro": "Notes on my projects and what I'm learning in AI — the first posts are coming soon.",
    "blog.empty.title": "Nothing to read here yet",
    "blog.empty.desc": "This section will soon host write-ups on my projects (RiceGuard, TellmE...) and technical notes. Check back soon, or follow my GitHub to see what's in progress.",
    "blog.empty.cta": "View my GitHub",
    "blog.empty.cta2": "Explore projects",
    "blog.soon": "Coming soon",

    "about.page_title": "About",
    "about.role": "AI Developer & Software Engineer",
    "about.p1": "I hold a Professional Bachelor's degree in Artificial Intelligence from the Institut de Formation et de Recherche en Informatique (IFRI), in Abomey-Calavi. Passionate about AI and technology more broadly, I use my development and data-analysis skills to build concrete, effective solutions.",
    "about.p2": "My background combines academic training with hands-on experience: AI development internships at a government ministry and an investment firm, hackathon participation, and several personal projects carried from prototype through to production.",
    "about.education": "Education",
    "about.experience": "Professional experience",
    "about.skills": "Skills",
    "about.achievements": "Participation & awards",
    "about.interests": "Interests",
    "about.interests_value": "Music, sport, reading.",
    "about.research": "Research interests",
    "about.research_value": "Reliable Machine Learning, model evaluation, robustness of learning systems, interpretability and responsible AI.",
    "about.beyond": "Beyond the code",
    "about.contact_kicker": "Contact",
    "about.contact_title": "Let's work together",
    "about.contact_desc": "For an internship, a freelance project or an AI collaboration, drop me a line — I'd be glad to hear about your project.",

    "edu1.title": "Professional Bachelor's in Artificial Intelligence",
    "edu1.org": "Institut de Formation et de Recherche en Informatique (IFRI), Abomey-Calavi",
    "edu1.when": "2022 – 2025",
    "edu2.title": "Google Certificates (Coursera)",
    "edu2.org": "Foundations: Data, Data, Everywhere · Foundations of Digital Marketing and E-commerce",
    "edu2.when": "2026",
    "edu3.title": "Baccalauréat, Series D",
    "edu3.org": "Collège Catholique Les Hibiscus, Parakou",
    "edu3.when": "2021 – 2022",
    "edu4.title": "BEPC (lower-secondary certificate)",
    "edu4.org": "Collège Catholique Les Hibiscus, Parakou",
    "edu4.when": "2018 – 2019",
    "edu5.title": "CEP (primary school certificate)",
    "edu5.org": "École Primaire Catholique St Joseph d'Alaga, Parakou",
    "edu5.when": "2014 – 2015",

    "achv.winner": "Winner",
    "achv1.title": "Winner — Road Safety Ideathon",
    "achv1.desc": "1st place with InTraSys, a smart traffic-light system. Organised by C3E (UAC's Centre for Employability and Entrepreneurship).",
    "achv2.title": "ASIN AI Hackathon 2025",
    "achv2.desc": "Designed an AI-powered platform to improve Beninese citizens' access to land-related information.",

    "footer.rights": "All rights reserved.",
    "footer.built": "Designed and built personally.",
    "footer.tagline": "AI developer — from the model to the application that ships it.",
    "footer.nav": "Navigation",
    "footer.contact": "Contact"
  }
};

/* ---------- Icônes (sprite SVG, style trait 24px) ---------- */
const ICONS = {
  'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  'arrow-up': '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  'mail': '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  'map-pin': '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  'github': '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  'linkedin': '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
  'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  'moon': '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  'menu': '<path d="M4 7h16M4 12h16M4 17h16"/>',
  'x': '<path d="M18 6 6 18M6 6l12 12"/>',
  'copy': '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  'check': '<path d="M20 6 9 17l-5-5"/>',
  'alert': '<path d="M12 8v4M12 16h.01"/>',
  'briefcase': '<rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  'graduation': '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  'trophy': '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
  'award': '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
  'code': '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
  'wrench': '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  'languages': '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
  'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  'heart': '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  'flask': '<path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.52 16h12.96"/>',
  'leaf': '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8M16 17H8M10 9H8"/>',
  'compass': '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z"/>',
  'trending-up': '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
  'message': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  'bot': '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',
  'scan': '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3"/>',
  'layers': '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
  'activity': '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  'book-open': '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  'certificate': '<rect width="18" height="14" x="3" y="3" rx="2"/><path d="M7 8h10M7 12h5"/><circle cx="16" cy="16" r="3"/><path d="m14.5 18.5-.5 3.5 2-1 2 1-.5-3.5"/>'
};

(function injectIconSprite(){
  const symbols = Object.entries(ICONS)
    .map(([name, body]) => `<symbol id="i-${name}" viewBox="0 0 24 24">${body}</symbol>`)
    .join('');
  const holder = document.createElement('div');
  holder.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden">${symbols}</svg>`;
  document.body.prepend(holder.firstChild);
})();

/* ---------- i18n ---------- */
function getLang(){
  try { return localStorage.getItem('bk-lang') || 'fr'; } catch (e) { return 'fr'; }
}

function t(key, lang = getLang()){
  const dict = translations[lang] || translations.fr;
  return dict[key] !== undefined ? dict[key] : (translations.fr[key] || '');
}

function applyLang(lang){
  const dict = translations[lang] || translations.fr;
  document.documentElement.setAttribute('lang', lang);
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
  });
  document.querySelectorAll('.lang-toggle button').forEach(btn => {
    const on = btn.dataset.lang === lang;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-pressed', String(on));
  });
  try { localStorage.setItem('bk-lang', lang); } catch (e) {}
}

/* ---------- thème clair / sombre ---------- */
function setTheme(theme){
  document.documentElement.setAttribute('data-theme', theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#09090B' : '#FAFAF9');
  try { localStorage.setItem('bk-theme', theme); } catch (e) {}
}

/* ---------- toast (succès / erreur) ---------- */
let toastTimer;
function showToast(message, type = 'success'){
  let toast = document.querySelector('.toast');
  if (!toast){
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  const icon = type === 'error' ? 'alert' : 'check';
  toast.classList.toggle('error', type === 'error');
  toast.innerHTML = `<span class="toast-icon"><svg class="i" aria-hidden="true"><use href="#i-${icon}"/></svg></span><span></span>`;
  toast.lastChild.textContent = message;
  requestAnimationFrame(() => toast.classList.add('show'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function copyText(text){
  if (navigator.clipboard && window.isSecureContext){
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand && document.execCommand('copy');
    ta.remove();
    ok ? resolve() : reject(new Error('copy failed'));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyLang(getLang());
  document.querySelectorAll('.lang-toggle button').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });

  // mark active nav link
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav.primary a').forEach(a => {
    if (a.getAttribute('href') === path){
      a.classList.add('active');
      a.setAttribute('aria-current', 'page');
    }
  });

  // thème
  const themeBtn = document.querySelector('.theme-toggle');
  if (themeBtn){
    themeBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
    });
  }

  // menu mobile
  const header = document.querySelector('.site-header');
  const menuBtn = document.querySelector('.menu-toggle');
  const closeMenu = () => {
    if (!header) return;
    header.classList.remove('nav-open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  };
  if (header && menuBtn){
    menuBtn.addEventListener('click', () => {
      const open = header.classList.toggle('nav-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    document.querySelectorAll('nav.primary a').forEach(a => a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
    document.addEventListener('click', e => { if (!header.contains(e.target)) closeMenu(); });
    window.matchMedia('(min-width: 821px)').addEventListener?.('change', closeMenu);
  }

  // en-tête : bordure au défilement + bouton « retour en haut »
  const toTop = document.querySelector('.to-top');
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 8);
    if (toTop) toTop.classList.toggle('show', y > 700);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop){
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const skip = document.querySelector('.brand');
      if (skip) skip.focus({ preventScroll: true });
    });
  }

  // copie de l'e-mail
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      copyText(btn.dataset.copy).then(() => {
        btn.classList.add('copied');
        showToast(t('toast.copied'));
        setTimeout(() => btn.classList.remove('copied'), 2000);
      }).catch(() => showToast(t('toast.copy_error'), 'error'));
    });
  });

  // apparition au défilement, avec léger décalage dans les grilles
  const revealTargets = document.querySelectorAll('.section-head, .card, .mini-list, .empty, .cta-band, .tl-item');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    revealTargets.forEach(el => {
      if (el.closest('.hero') || el.closest('.tl-item') && !el.classList.contains('tl-item') || el.closest('.about-hero')) return;
      const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
      const index = siblings.indexOf(el);
      el.style.setProperty('--reveal-delay', `${Math.min(index, 4) * 70}ms`);
      el.classList.add('reveal-init');
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting){
          entry.target.classList.add('reveal-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal-init').forEach(el => io.observe(el));
  }
});
