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

    "stats.internships": "stages en intelligence artificielle",
    "stats.projects": "projets menés, du prototype à l'application",
    "stats.award": "place à l'Idéathon Sécurité Routière",
    "about.contact_desc": "Le plus simple est de m'écrire par e-mail. Mon CV est aussi disponible au téléchargement.",
    "about.contact_cta": "Ouvert aux opportunités",
    "ui.available": "Disponible",
    "about.beyond": "Recherche et loisirs",
    "edu1.note": "Diplômé avec la plus haute mention · Soutenance finale : juillet 2026",
    "kind.final": "Projet de fin d'études",
    "kind.personal": "Projet personnel",
    "kind.academic": "Projet académique",
    "m.accuracy": "précision en validation",
    "m.size": "modèle (au lieu de 13,2 Mo)",
    "m.latency": "par prédiction (au lieu de 210 ms)",
    "m.size_value": "3,3 Mo",
    "achv3.title": "Ambassadeur IndabaX Bénin 2026, Atlantique",
    "achv3.desc": "Sélectionné pour promouvoir l'intelligence artificielle et mobiliser la communauté locale : partage de connaissances et actions de sensibilisation à l'IA dans le département de l'Atlantique.",
    "achv4.title": "Statut d'Étudiant-Entrepreneur, UAC",
    "achv4.desc": "Reconnaissance officielle dans le programme d'accompagnement à l'entrepreneuriat étudiant de l'Université d'Abomey-Calavi (niveau 1 : Initiateur).",
    "achv5.title": "Machine Learning Club",
    "achv5.desc": "Participation aux formations techniques et au partage de connaissances en machine learning.",
    "achv.ambassador": "Ambassadeur",
    "achv.club": "Club",
    "skills.code": "Langages & données",
    "skills.ml": "IA & machine learning",
    "skills.frameworks": "Frameworks & bibliothèques",
    "p.riceguard.eval": "Évaluation du modèle",
    "fig.curves": "Précision et perte sur 20 époques, entraînement et validation.",
    "fig.matrix": "Matrice de confusion : 1 709 bonnes prédictions sur 1 726 images d'évaluation.",
    "fig.open": "Agrandir",
    "alt.rg_home": "Écran d'accueil de l'application RiceGuard",
    "alt.rg_result": "Diagnostic RiceGuard : helminthosporiose détectée sur une feuille de riz",
    "alt.rg_curves": "Courbes de précision et de perte du modèle RiceGuard",
    "alt.rg_matrix": "Matrice de confusion du modèle RiceGuard sur quatre maladies",
    "alt.tellme": "Maquette de l'interface TellmE : la réponse cite les passages exacts du règlement de stage",
    "alt.mef": "Maquette de l'interface d'orientation : profil du candidat et structures recommandées, avec l'explication du choix",
    "ui.music": "Musique",
    "music.title": "Écouter pendant la visite",
    "music.ambient": "Ambiance douce",
    "music.ambient_sub": "Instrumental original",
    "music.didi_sub": "Didi B · lecteur Audiomack",
    "music.off": "Couper la musique",
    "music.reduce": "Réduire le lecteur",
    "music.expand": "Agrandir le lecteur",
    "music.close": "Fermer le lecteur",
    "ui.menu": "Menu",
    "ui.close": "Fermer",
    "ui.first": "1re",
    "ui.copy": "Copier",
    "ui.copied": "Copié",
    "ui.copy_failed": "Sélectionnez l'adresse",
    "ui.portrait": "Portrait, Abomey-Calavi, Bénin",
    "footer.top": "Haut de page",
    "footer.colophon": "Composé en Archivo et Newsreader.",
    "a11y.skip": "Aller au contenu",
    "a11y.nav": "Navigation principale",
    "a11y.lang": "Langue",
    "a11y.theme": "Basculer le thème clair / sombre",
    "a11y.menu": "Ouvrir le menu",
    "a11y.copy": "Copier l'adresse e-mail",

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


    "home.projects.title": "Projets récents",
    "home.projects.see_all": "Tous les projets",
    "home.experience.title": "Expérience",
    "home.skills.title": "Compétences",

    "cta.title": "Contact",

    "exp0.role": "Stagiaire en développement d'agents IA",
    "exp0.org": "PULSIA Group",
    "exp0.when": "2026",
    "exp0.desc": "Contribution au développement d'un agent IA dédié à la réservation de voyages ; conception des interactions conversationnelles qui guident l'utilisateur tout au long de la réservation.",

    "skills.tech": "Techniques",
    "skills.tools": "Outils",
    "skills.soft": "Savoir-être",
    "skills.lang": "Langues",

    "exp1.role": "Stagiaire en IA et analyse de données",
    "exp1.org": "Ministère de l'Économie et des Finances, Direction des Systèmes d'Information, Cotonou",
    "exp1.when": "Mai 2025 – Août 2025",
    "exp1.desc": "Contribution à un système intelligent de gestion des missions officielles ; mise en place d'estimation des coûts, d'analyse de données et d'aide à la décision ; exploration d'approches prédictives pour certains processus administratifs.",

    "exp2.role": "Stagiaire en intelligence artificielle",
    "exp2.org": "Holding Bourjon Investment, Cotonou",
    "exp2.when": "Août 2024 – Septembre 2024",
    "exp2.desc": "Contribution à un chatbot d'accompagnement pour une application de mentorat ; automatisation de l'extraction d'informations sur des factures ; préparation et traitement de données pour la modélisation prédictive.",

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
    "p.riceguard.desc": "Application Android hors-ligne qui détecte quatre maladies du riz à partir d'une photo : blast, brûlure bactérienne, tache brune et tungro. Modèle MobileNetV2 entraîné sur 5 754 images, puis quantifié en INT8 : de 13,2 Mo à 3,3 Mo, et de 210 ms à 45 ms d'inférence sur téléphone.",

    "p.tellme.title": "TellmE",
    "p.tellme.role": "Assistant documentaire par recherche augmentée (RAG)",
    "p.tellme.desc": "Système de questions-réponses sur ses propres documents (PDF, DOCX, TXT) qui combine recherche sémantique et modèles de langage ; les réponses citent la page source exacte. Exploration des modèles d'embedding et d'une recherche hybride sémantique + lexicale, interface en streaming mot à mot.",

    "p.mef.title": "Assistant IA d'orientation",
    "p.mef.role": "Prototype d'orientation des stagiaires (FastAPI)",
    "p.mef.desc": "Assistant qui oriente les candidats vers les structures adaptées à leur profil, via une API qui fournit des recommandations accompagnées d'explications. L'accent est mis sur la pertinence et la transparence des recommandations.",

    "p.ayestream.title": "AyeStream",
    "p.ayestream.role": "Marketplace SaaS de vente d'abonnements",
    "p.ayestream.desc": "Plateforme de vente d'abonnements streaming et outils IA, avec attribution automatique et sécurisée des comptes, paiement en ligne vérifié par signature, panneau d'administration complet.",

    "p.intrasys.title": "InTraSys",
    "p.intrasys.role": "Feux de signalisation intelligents pour la sécurité routière",
    "p.intrasys.desc": "Système de feux tricolores intelligents pensé pour fluidifier et sécuriser le trafic. Projet primé : 1ère place à l'Idéathon Sécurité Routière du C3E (UAC).",


    "p.other1": "Système de résumé automatique de texte (NLP)",
    "p.other2": "Optimisation et planification automatique d'examens par modèle algorithmique",
    "p.other3": "Chatbot open source de questions-réponses",
    "p.other4": "Segmentation d'images et reconnaissance de caractères (vision par ordinateur)",
    "p.other5": "Prédiction du stade d'une maladie rénale chronique",

    "blog.page_title": "Blog",
    "blog.intro": "Des notes sur mes projets et sur ce que j'apprends en IA. Les premiers articles arrivent bientôt.",
    "blog.empty.title": "Rien à lire ici pour l'instant",
    "blog.empty.desc": "Cette section accueillera bientôt des retours d'expérience sur mes projets (RiceGuard ainsi que d'autres.) et des notes techniques. Revenez prochainement, ou suivez mon GitHub pour voir ce qui est en cours.",
    "blog.empty.cta": "Voir mon GitHub",
    "blog.empty.cta2": "Découvrir les projets",
    "blog.soon": "Bientôt",

    "about.page_title": "À propos",
    "about.role": "Développeur IA",
    "about.p1": "Je suis titulaire d'une Licence Professionnelle en Intelligence Artificielle et Applications, obtenue avec la plus haute mention à l'Institut de Formation et de Recherche en Informatique (IFRI) de l'Université d'Abomey-Calavi. Passionné par l'IA et la technologie au sens large, j'utilise mes compétences en développement et en analyse de données pour construire des solutions concrètes et fiables, qui répondent à des problèmes réels.",
    "about.p2": "Mon parcours combine formation académique et expériences pratiques : stages en développement IA dans un ministère et dans une entreprise d'investissement, participation à des hackathons, et plusieurs projets personnels menés du prototype jusqu'à la mise en production.",
    "about.education": "Formation",
    "about.experience": "Expérience professionnelle",
    "about.skills": "Compétences",
    "about.achievements": "Participations & distinctions",
    "about.interests": "Centres d'intérêt",
    "about.interests_value": "Musique, sport, lecture.",
    "about.research": "Intérêts de recherche",
    "about.research_value": "IA multimodale, vision par ordinateur, modèles vision-langage, IA pour l'architecture, modélisation 3D et design génératif.",
    "about.contact_title": "Coordonnées",

    "edu1.title": "Licence Professionnelle en Intelligence Artificielle et Applications",
    "edu1.org": "Institut de Formation et de Recherche en Informatique (IFRI), Université d'Abomey-Calavi",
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
    "achv1.title": "Lauréat de l'Idéathon Sécurité Routière",
    "achv1.desc": "1ère place avec InTraSys, système de feux tricolores intelligents pensé pour fluidifier et sécuriser le trafic. Organisé par le C3E (Centre pour l'Employabilité et l'Entrepreneuriat de l'UAC) dans le cadre de l'Idéathon Sécurité Routière.",
    "achv2.title": "Hackathon IA 2025, ASIN",
    "achv2.desc": "Conception d'une plateforme intégrant l'IA pour faciliter l'accès à l'information sur le foncier aux citoyens béninois.",

    "footer.rights": "Tous droits réservés.",
    "footer.built": "Site conçu et développé personnellement.",
    "footer.contact": "Contact"
  },

  en: {
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.blog": "Blog",
    "nav.about": "About",

    "stats.internships": "internships in artificial intelligence",
    "stats.projects": "projects carried from prototype to application",
    "stats.award": "place at the Road Safety Ideathon",
    "about.contact_desc": "The easiest way to reach me is by email. My CV is also available to download.",
    "about.contact_cta": "Open to opportunities",
    "ui.available": "Available",
    "about.beyond": "Research and interests",
    "edu1.note": "Graduated with Highest Honors · Final defense: July 2026",
    "kind.final": "Final degree project",
    "kind.personal": "Personal project",
    "kind.academic": "Academic project",
    "m.accuracy": "validation accuracy",
    "m.size": "model (down from 13.2 MB)",
    "m.latency": "per prediction (down from 210 ms)",
    "m.size_value": "3.3 MB",
    "achv3.title": "IndabaX Benin 2026 Ambassador, Atlantique",
    "achv3.desc": "Selected to promote artificial intelligence and engage the local community through knowledge-sharing and AI outreach in the Atlantique department.",
    "achv4.title": "Student Entrepreneur Status, UAC",
    "achv4.desc": "Official recognition under the University of Abomey-Calavi's student entrepreneurship programme (Level 1: Initiator).",
    "achv5.title": "Machine Learning Club",
    "achv5.desc": "Took part in technical training and knowledge-sharing activities in machine learning.",
    "achv.ambassador": "Ambassador",
    "achv.club": "Club",
    "skills.code": "Languages & data",
    "skills.ml": "AI & machine learning",
    "skills.frameworks": "Frameworks & libraries",
    "p.riceguard.eval": "Model evaluation",
    "fig.curves": "Accuracy and loss over 20 epochs, training and validation.",
    "fig.matrix": "Confusion matrix: 1,709 correct predictions out of 1,726 evaluation images.",
    "fig.open": "Enlarge",
    "alt.rg_home": "RiceGuard app home screen",
    "alt.rg_result": "RiceGuard diagnosis: brown spot detected on a rice leaf",
    "alt.rg_curves": "RiceGuard model accuracy and loss curves",
    "alt.rg_matrix": "RiceGuard model confusion matrix across four diseases",
    "alt.tellme": "TellmE interface mockup: the answer cites the exact passages of the internship regulations",
    "alt.mef": "Orientation interface mockup: candidate profile and recommended organisations, with the reasoning behind the choice",
    "ui.music": "Music",
    "music.title": "Listen while you browse",
    "music.ambient": "Soft ambience",
    "music.ambient_sub": "Original instrumental",
    "music.didi_sub": "Didi B · Audiomack player",
    "music.off": "Turn music off",
    "music.reduce": "Minimise the player",
    "music.expand": "Expand the player",
    "music.close": "Close the player",
    "ui.menu": "Menu",
    "ui.close": "Close",
    "ui.first": "1st",
    "ui.copy": "Copy",
    "ui.copied": "Copied",
    "ui.copy_failed": "Select the address",
    "ui.portrait": "Portrait, Abomey-Calavi, Benin",
    "footer.top": "Back to top",
    "footer.colophon": "Set in Archivo and Newsreader.",
    "a11y.skip": "Skip to content",
    "a11y.nav": "Main navigation",
    "a11y.lang": "Language",
    "a11y.theme": "Toggle light / dark theme",
    "a11y.menu": "Open menu",
    "a11y.copy": "Copy email address",

    "hero.eyebrow": "Portfolio",
    "hero.status": "Open to opportunities",
    "hero.role": "AI Developer & Software Engineer",
    "hero.intro": "Holder of a Professional Bachelor's degree in Artificial Intelligence from IFRI, I build practical solutions, from the model to the application that ships it. Machine learning, NLP, computer vision, data analysis and prediction.",
    "hero.cta_projects": "View projects",
    "hero.cta_contact": "Get in touch",
    "hero.cta_cv": "Download my CV",
    "hero.email": "Email",
    "hero.phone": "Phone",
    "hero.location": "Location",
    "hero.location_value": "Abomey-Calavi, Benin",
    "hero.github": "GitHub",
    "hero.linkedin": "LinkedIn",


    "home.projects.title": "Recent projects",
    "home.projects.see_all": "All projects",
    "home.experience.title": "Experience",
    "home.skills.title": "Skills",

    "cta.title": "Contact",

    "exp0.role": "AI Agent Development Intern",
    "exp0.org": "PULSIA Group",
    "exp0.when": "2026",
    "exp0.desc": "Contributed to an AI agent dedicated to travel booking; helped design the conversational interactions that guide users throughout the booking process.",

    "skills.tech": "Technical",
    "skills.tools": "Tools",
    "skills.soft": "Soft skills",
    "skills.lang": "Languages",

    "exp1.role": "AI & Data Analysis Intern",
    "exp1.org": "Ministry of Economy and Finance, Information Systems Department, Cotonou",
    "exp1.when": "May 2025 – Aug 2025",
    "exp1.desc": "Contributed to an intelligent system for managing official assignments; implemented cost estimation, data analysis and decision-support features; explored predictive approaches for selected administrative processes.",

    "exp2.role": "AI Intern",
    "exp2.org": "Holding Bourjon Investment, Cotonou",
    "exp2.when": "Aug 2024 – Sep 2024",
    "exp2.desc": "Contributed to a chatbot supporting mentoring activities; automated information extraction from invoices; prepared and processed data for predictive modelling.",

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
    "p.riceguard.desc": "An offline Android app that detects four rice diseases from a photo: Blast, Bacterial Leaf Blight, Brown Spot and Tungro. A MobileNetV2 model trained on 5,754 images, then INT8-quantized: from 13.2 MB to 3.3 MB, and from 210 ms to 45 ms on-device inference.",

    "p.tellme.title": "TellmE",
    "p.tellme.role": "Retrieval-augmented document assistant (RAG)",
    "p.tellme.desc": "A question-answering system over your own documents (PDF, DOCX, TXT) combining semantic search and language models, with answers citing the exact source page. Explored embedding models and hybrid semantic + lexical retrieval, with a word-by-word streaming interface.",

    "p.mef.title": "AI Orientation Assistant",
    "p.mef.role": "Intern orientation prototype (FastAPI)",
    "p.mef.desc": "An assistant that guides applicants toward organisations suited to their profile, through an API that returns recommendations together with explanations. The focus is on relevant, transparent recommendations.",

    "p.ayestream.title": "AyeStream",
    "p.ayestream.role": "SaaS subscription marketplace",
    "p.ayestream.desc": "A marketplace for streaming and AI-tool subscriptions, with secure automatic account assignment, signature-verified online payment, and a full admin panel.",

    "p.intrasys.title": "InTraSys",
    "p.intrasys.role": "Smart traffic lights for road safety",
    "p.intrasys.desc": "An intelligent traffic-light system designed to ease and secure traffic flow. Award-winning: 1st place at C3E's (UAC) Road Safety Ideathon.",


    "p.other1": "Automatic text summarisation system (NLP)",
    "p.other2": "Automatic exam scheduling optimisation via an algorithmic model",
    "p.other3": "Open-source question-answering chatbot",
    "p.other4": "Image segmentation and character recognition (computer vision)",
    "p.other5": "Chronic kidney disease stage prediction",

    "blog.page_title": "Blog",
    "blog.intro": "Notes on my projects and on what I'm learning in AI. The first posts are coming soon.",
    "blog.empty.title": "Nothing to read here yet",
    "blog.empty.desc": "This section will soon host write-ups on my projects (RiceGuard, TellmE...) and technical notes. Check back soon, or follow my GitHub to see what's in progress.",
    "blog.empty.cta": "View my GitHub",
    "blog.empty.cta2": "Explore projects",
    "blog.soon": "Coming soon",

    "about.page_title": "About",
    "about.role": "AI Developer & Software Engineer",
    "about.p1": "I hold a Professional Bachelor's degree in Artificial Intelligence and Applications, earned with Highest Honors at the Institute of Training and Research in Computer Science (IFRI), University of Abomey-Calavi. Passionate about AI and technology more broadly, I use my development and data-analysis skills to build concrete, reliable solutions to real-world problems.",
    "about.p2": "My background combines academic training with hands-on experience: AI development internships at a government ministry and an investment firm, hackathon participation, and several personal projects carried from prototype through to production.",
    "about.education": "Education",
    "about.experience": "Professional experience",
    "about.skills": "Skills",
    "about.achievements": "Participation & awards",
    "about.interests": "Interests",
    "about.interests_value": "Music, sport, reading.",
    "about.research": "Research interests",
    "about.research_value": "Multimodal AI, computer vision, vision-language models, AI for architecture, 3D modelling and generative design.",
    "about.contact_title": "Contact details",

    "edu1.title": "Professional Bachelor's in Artificial Intelligence and Applications",
    "edu1.org": "Institute of Training and Research in Computer Science (IFRI), University of Abomey-Calavi",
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
    "achv1.title": "Winner of the Road Safety Ideathon",
    "achv1.desc": "1st place with InTraSys, a smart traffic-light system. Organised by C3E (UAC's Centre for Employability and Entrepreneurship).",
    "achv2.title": "ASIN AI Hackathon 2025",
    "achv2.desc": "Designed an AI-powered platform to improve Beninese citizens' access to land-related information.",

    "footer.rights": "All rights reserved.",
    "footer.built": "Designed and built personally.",
    "footer.contact": "Contact"
  }
};

/* ---------- Icônes (sprite SVG injecté) ---------- */
const ICONS = {
  'mail': '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  'map-pin': '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  'github': '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  'linkedin': '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
  'briefcase': '<rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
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
  'layers': '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
  'book-open': '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>'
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

function t(key){
  const dict = translations[getLang()] || translations.fr;
  return dict[key] !== undefined ? dict[key] : (translations.fr[key] || '');
}

function applyLang(lang){
  const dict = translations[lang] || translations.fr;
  document.documentElement.setAttribute('lang', lang);
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    const key = el.getAttribute('data-i18n-alt');
    if (dict[key] !== undefined) el.setAttribute('alt', dict[key]);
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
  syncMenuLabel();
}

/* ---------- thème clair / sombre ---------- */
function setTheme(theme){
  document.documentElement.setAttribute('data-theme', theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#12110E' : '#F1EEE7');
  document.querySelectorAll('.theme-toggle').forEach(b => b.setAttribute('aria-pressed', String(theme === 'dark')));
  try { localStorage.setItem('bk-theme', theme); } catch (e) {}
}

/* ---------- menu mobile ---------- */
function syncMenuLabel(){
  const header = document.querySelector('.masthead');
  const btn = document.querySelector('.menu-toggle');
  if (!header || !btn) return;
  btn.textContent = t(header.classList.contains('nav-open') ? 'ui.close' : 'ui.menu');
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
  setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  });

  // menu mobile (plein écran)
  const header = document.querySelector('.masthead');
  const menuBtn = document.querySelector('.menu-toggle');
  const setMenu = (open) => {
    header.classList.toggle('nav-open', open);
    document.body.classList.toggle('nav-lock', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    syncMenuLabel();
  };
  if (header && menuBtn){
    menuBtn.addEventListener('click', () => setMenu(!header.classList.contains('nav-open')));
    document.querySelectorAll('nav.primary a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && header.classList.contains('nav-open')) setMenu(false); });
    const mq = window.matchMedia('(min-width: 861px)');
    if (mq.addEventListener) mq.addEventListener('change', () => setMenu(false));
  }

  // copie de l'e-mail : le bouton lui-même confirme
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const restore = () => { btn.classList.remove('copied'); btn.textContent = t('ui.copy'); };
      copyText(btn.dataset.copy).then(() => {
        btn.classList.add('copied');
        btn.textContent = t('ui.copied');
        setTimeout(restore, 1800);
      }).catch(() => {
        btn.textContent = t('ui.copy_failed');
        setTimeout(restore, 2400);
      });
    });
  });
});

