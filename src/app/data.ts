export const ndrcApplicationLinks = {
    capNego: "https://cap-nego.vercel.app/",
    eduVideo: "https://eduvideo-production-3166.up.railway.app/",
    videoFactory: "https://video-factory-console-production.up.railway.app/",
    profVirtuel: "https://applicompndrc.vercel.app/",
    fullNdrc: "https://fullndrc.jacquesgiraudeau.com/",
    ndrcAtelier: "https://ndrc-atelier.vercel.app/",
    assistantWordPress: "/assistant-wordpress",
    assistantPrestaShop: "/assistant-prestashop",
}

export const portfolioData = {
    personalInfo: {
        name: "Jacques Giraudeau",
        title: "Formateur IA & Technologies du Numérique",
        subtitle: "Au service de la formation et de la pédagogie",
        email: "jacques.giraudeau@gmail.com",
        phone: "06 14 02 83 68",
        location: "Marseille et périphérie / Cassis",
        linkedin: "https://www.linkedin.com/in/jacques-giraudeau-71539020",
        websites: ["jacquesgiraudeau.com", "blog.jacquesgiraudeau.com"],
        catchphrase: "Déployer un LMS ou former à l’IA ne pose pas de problème technique. Le vrai enjeu, c’est l’adoption par les équipes."
    },
    about: {
        summary: "Professeur agrégé d'économie Gestion option marketing diplômé ESC Marseille (Kedge) et Master 2 MFEG ingénierie de la formation à distance (Université Rennes). Expert en ingénierie de formation, je conçois des modules E-learning et accompagne les établissements dans le déploiement de leurs plateformes numériques (Moodle, Chamilo, Google Workspace). J'interviens également sur l'adoption de l'IA générative dans les pratiques pédagogiques.",
        skills: [
            "Ingénierie de la formation à distance (LMS/LCMS)",
            "Formation de formateurs",
            "Intelligence Artificielle Pédagogique",
            "Administration Moodle / Chamilo / Theia",
            "Google Workspace for Education",
            "Didactique Économie & Gestion",
            "Marketing Digital & Négociation"
        ],
        certifications: [
            "Agrégation Economie Gestion Marketing",
            "Master 2 Ingénierie de la Formation à Distance",
            "Certificat Gestion de Projet (Centrale Lille)",
            "DigiMOOC Certification"
        ]
    },
    experience: [
        {
            role: "Formateur Indépendant Freelance",
            company: "Giraudeau Jacques",
            period: "Octobre 2025 - Présent",
            location: "Cassis / Marseille",
            description: "Accompagnement des organismes de formation sur l'IA et le numérique. Mise en place de plateformes LMS, formation des équipes à l'usage des outils digitaux."
        },
        {
            role: "Responsable de Projet Numérique",
            company: "Lycée Sully",
            period: "Avril 2016 - Décembre 2025",
            location: "Marseille",
            description: "Administration de la plateforme Theia, coordination du projet 'Classe Numérique' et tablettes. Formation des équipes enseignantes aux nouveaux outils."
        },
        {
            role: "Gestionnaire des Plateformes de Formation",
            company: "LTP Sully",
            period: "Janvier 2008 - Décembre 2025",
            location: "Marseille",
            description: "Installation et maintenance des outils (Claroline, Chamilo, Moodle). Conception de modules e-learning. Administration de la suite Google pour l'éducation."
        },
        {
            role: "Formateur d'Enseignants (Master MEEF)",
            company: "ISFEC Institut Saint Cassien",
            period: "Septembre 2013 - Décembre 2025",
            location: "Région de Marseille",
            description: "Enseignement de la didactique de l'économie gestion (Module Méthodologie et Commercialisation). Préparation aux oraux du CAPET/Agrégation."
        },
        {
            role: "Enseignant Agrégé Économie Gestion",
            company: "Lycée Sully",
            period: "Septembre 1990 - Décembre 2025",
            location: "Marseille",
            description: "Professeur référent BTS NDRC, Bachelor Marketing. Enseignement en négociation, marketing digital, gestion de projet. Mise en place de projets de classe inversée."
        }
    ],
    education: [
        {
            school: "Université Rennes 1",
            degree: "Master 2, Ingénierie de la formation à Distance",
            year: "2011 - 2012"
        },
        {
            school: "KEDGE Business School",
            degree: "DESCAF, Marketing Gestion",
            year: "1981 - 1985"
        },
        {
            school: "École Centrale de Lille",
            degree: "Certificat Gestion de Projet (MOOC)",
            year: "2013"
        }
    ],
    projects: [
        {
            title: "Cap Négo",
            description: "Serious game de négociation-vente pour préparer l’épreuve E4 du BTS NDRC. L’apprenant prépare son rendez-vous, négocie avec un client joué par l’IA et reçoit un bilan fondé sur la grille d’évaluation E4.",
            details: {
                features: "Préparation à partir d’une fiche de cas, entretien simulé avec un client IA, traitement des objections et bilan selon les critères E4.",
                benefit: "L’étudiant peut répéter un entretien et repérer le geste de négociation à retravailler avant un oral.",
                example: "Rejouer le même rendez-vous en modifiant les questions de découverte, puis comparer les deux bilans avec la grille E4.",
            },
            link: ndrcApplicationLinks.capNego,
            tags: ["BTS NDRC", "Épreuve E4", "Négociation-vente", "IA pédagogique"]
        },
        {
            title: "EduVideo Generator",
            description: "Création de tutoriels vidéo pas à pas sur WordPress et PrestaShop. Le formateur valide le plan, relit les captures d’écran et ajuste la voix off avant le montage en MP4.",
            details: {
                features: "Plan modifiable avant la capture, création du storyboard à partir des écrans, édition de la voix off par étape et assemblage en MP4.",
                benefit: "La démonstration montre les écrans que l’apprenant retrouvera en TP. La narration peut être ajustée à son niveau et aux points de vigilance de la manipulation.",
                example: "Montrer comment créer des variantes d’un produit PrestaShop, puis demander de reproduire la procédure avec un autre article.",
            },
            link: ndrcApplicationLinks.eduVideo,
            tags: ["WordPress", "PrestaShop", "Tutoriels vidéo", "Capture d’écran"]
        },
        {
            title: "Vidéo Factory",
            description: "Production de vidéos pédagogiques multiformat. La console permet de rédiger un script, de le structurer en scènes et de lancer le rendu au format paysage (16:9), vertical (9:16), portrait (4:5) ou carré (1:1).",
            details: {
                features: "Édition du script, découpage en scènes HyperFrames et choix du format au moment de préparer la production.",
                benefit: "Le formateur peut adapter le cadrage et la quantité d’information au contexte de consultation, en classe ou sur mobile.",
                example: "Préparer une vidéo 16:9 pour présenter la découverte du besoin et une capsule verticale centrée sur la reformulation.",
            },
            link: ndrcApplicationLinks.videoFactory,
            tags: ["Vidéo pédagogique", "HyperFrames", "Multiformat"]
        },
        {
            title: "Full NDRC",
            description: "Plateforme de suivi des épreuves E4, E5B et E6 du BTS NDRC pour les étudiants et les enseignants.",
            details: {
                features: "Accès aux parcours par épreuve, suivi de la progression et espace de pratique WordPress ou PrestaShop pour E5B.",
                benefit: "L’enseignant repère les compétences à consolider et l’étudiant peut relier une activité à l’épreuve qu’elle prépare.",
                example: "Structurer une semaine de révision avec une préparation d’entretien E4, un TP PrestaShop en E5B et un point sur le dossier E6.",
            },
            link: ndrcApplicationLinks.fullNdrc,
            tags: ["Next.js", "Full NDRC", "Évaluation CCF", "CMS (WP/Presta)", "SaaS"]
        },
        {
            title: "NDRC Atelier (Solution Digitale E5)",
            description: "Création de sites d’entraînement WordPress et PrestaShop et suivi des compétences numériques en BTS NDRC.",
            details: {
                features: "Déploiement de sites élèves depuis des modèles et tableau de suivi des compétences par apprenant.",
                benefit: "Le formateur peut donner à chacun un environnement de départ comparable et consacrer la séance aux manipulations et au retour sur les résultats.",
                example: "Distribuer la même boutique de départ à une classe, puis suivre quels étudiants savent créer un produit et gérer ses déclinaisons.",
            },
            link: ndrcApplicationLinks.ndrcAtelier,
            tags: ["Next.js", "Infrastructure WHM", "Suivi Pédagogique", "SaaS", "E-learning"]
        },
        {
            title: "Assistant PrestaShop RAG",
            description: "Assistant documentaire sécurisé pour les enseignants et étudiants BTS NDRC. Il interroge les supports PrestaShop indexés et restitue des réponses sourcées pour accompagner les manipulations en autonomie.",
            details: {
                features: "Questions en langage courant sur les supports PrestaShop indexés, restitution de pistes de manipulation et références à consulter. Accès avec identifiants.",
                benefit: "Les étudiants peuvent chercher de l’aide pendant un TP et vérifier une réponse en revenant au support de cours.",
                example: "Demander comment paramétrer une déclinaison, retrouver la procédure citée puis vérifier le résultat dans la boutique d’entraînement.",
            },
            link: ndrcApplicationLinks.assistantPrestaShop,
            tags: ["RAG", "PrestaShop", "BTS NDRC", "IA Pédagogique"]
        },
        {
            title: "Assistant WordPress RAG",
            description: "Assistant documentaire sécurisé pour accompagner les étudiants sur WordPress, Astra, Spectra et Yoast SEO. Il répond à partir des tutoriels indexés et cite les sources utilisées.",
            details: {
                features: "Recherche dans les tutoriels WordPress, Astra, Spectra et Yoast SEO, réponses avec références et suggestions de questions. Accès avec identifiants.",
                benefit: "En TP, l’étudiant peut débloquer une manipulation tout en apprenant à justifier son choix à partir d’une source.",
                example: "Faire comparer la réponse de l’assistant sur la création d’un menu avec le tutoriel, puis vérifier en classe que le menu fonctionne.",
            },
            link: ndrcApplicationLinks.assistantWordPress,
            tags: ["RAG", "WordPress", "Astra", "Spectra"]
        },
        {
            title: "WHM Manager",
            description: "Gestionnaire d'infrastructures cPanel/WHM automatisé. Permet le provisioning rapide de comptes d'hébergement pour les apprenants, le clonage de sites WordPress/PrestaShop et la gestion centralisée du déploiement pédagogique.",
            details: {
                features: "Création de comptes d’hébergement, clonage de sites WordPress ou PrestaShop et suivi du déploiement depuis une console.",
                benefit: "L’enseignant prépare les environnements de TP d’une classe en série et peut proposer des conditions de départ comparables.",
                example: "Cloner une boutique modèle pour toute la promotion avant une séance sur le catalogue produit.",
            },
            link: "https://whm-manager-production.up.railway.app/",
            tags: ["Next.js", "API WHM", "Automatisation", "DevOps Pédagogique"]
        },
        {
            title: "Évaluation CEJM",
            description: "Plateforme collaborative de suivi des compétences. Permet la confrontation visuelle entre l'auto-évaluation de l'étudiant et la notation du formateur, basée sur des observables détaillés et des critères personnalisables.",
            details: {
                features: "Grilles personnalisables, auto-évaluation des étudiants, évaluation du formateur et comparaison par critère observable.",
                benefit: "L’écart entre les deux évaluations donne un point de départ concret pour expliciter les attentes et orienter la remédiation.",
                example: "Comparer les appréciations sur l’usage des sources dans une étude de cas, puis faire réécrire un argument à partir d’une preuve précise.",
            },
            link: "https://eval-cejm-app.vercel.app/",
            tags: ["Next.js", "Pédagogie", "Suivi Compétences"]
        },
        {
            title: "ProfVirtuel (AppliComp NDRC)",
            description: "Assistant IA pour accompagner les étudiants et les enseignants dans le travail sur les contenus du BTS NDRC.",
            details: {
                features: "Dialogue avec un assistant IA pour poser des questions liées aux contenus et aux activités du BTS NDRC.",
                benefit: "L’apprenant peut formuler ses difficultés et obtenir une première explication à confronter à son cours ou à la consigne du formateur.",
                example: "Faire reformuler la différence entre une caractéristique et un avantage commercial, puis appliquer cette distinction à un produit étudié en classe.",
            },
            link: ndrcApplicationLinks.profVirtuel,
            tags: ["Next.js", "IA Gemini", "SaaS"]
        },
        {
            title: "AppliProf NDRC",
            description: "Application de suivi et de gestion pour les enseignants. Outil d'aide à l'évaluation et au pilotage.",
            details: {
                features: "Espace enseignant pour organiser le suivi des étudiants et rassembler les informations utiles à l’évaluation.",
                benefit: "En regroupant les observations, le formateur peut s’appuyer sur plusieurs situations de travail pour préparer un retour individualisé.",
                example: "Reprendre les observations d’un étudiant après plusieurs séances et décider avec lui du prochain objectif de progression.",
            },
            link: "https://appliprofndrc.onrender.com/",
            tags: ["Web App", "Outil Métier"]
        },
        {
            title: "Suivi CCF NDRC",
            description: "Application complète de gestion et de suivi des Contrôles en Cours de Formation (CCF) pour le BTS NDRC. Permet la digitalisation des fiches E4 et E6, le dépôt de documents par les étudiants et l'évaluation par les professeurs.",
            details: {
                features: "Fiches E4 et E6 numériques, dépôt de documents par les étudiants et évaluation des dossiers par les enseignants.",
                benefit: "Les justificatifs restent rattachés au travail évalué, ce qui facilite la préparation du dossier et les retours ciblés sur ses pièces.",
                example: "Relire une fiche E4 avec ses annexes et demander un élément supplémentaire qui démontre la contribution personnelle de l’étudiant.",
            },
            link: "https://ccfbts.vercel.app/",
            tags: ["Fullstack", "Next.js", "Digitalisation examen"]
        },
        {
            title: "Échecs Calanques",
            description: "Site vitrine moderne et dynamique pour le club d'échecs de Cassis. Présentation des activités, agenda des tournois et inscription en ligne, avec une identité visuelle forte.",
            details: {
                features: "Présentation du club, agenda des événements et accès à l’inscription aux activités ou tournois.",
                benefit: "Le site peut servir d’exemple réel pour étudier le parcours utilisateur et les informations attendues sur un site associatif.",
                example: "Demander aux étudiants de repérer les étapes entre la découverte d’un tournoi et l’inscription, puis de proposer une amélioration argumentée.",
            },
            link: "https://echecs-calanques.fr/",
            tags: ["Site Vitrine", "Design UI/UX", "Next.js"]
        },
        {
            title: "PostInsta",
            description: "Plateforme IA de génération et gestion de contenus Instagram. Automatise la création de calendriers éditoriaux, légendes et images grâce à l'IA (Claude & Gemini). Idéal pour les créateurs de contenu et community managers.",
            details: {
                features: "Préparation du calendrier éditorial à partir d’un brief, génération de légendes et de visuels pour Instagram.",
                benefit: "Les élèves peuvent comparer plusieurs propositions et justifier un choix éditorial en fonction d’une cible, d’un objectif et d’un ton.",
                example: "Construire une semaine de publications pour un commerce fictif, puis réécrire une légende qui ne correspond pas à la cible.",
            },
            link: "https://postinsta-one.vercel.app/",
            tags: ["Next.js", "IA Claude & Gemini", "SaaS", "Social Media"]
        },
        {
            title: "Regata",
            description: "Application de briefing tactique intelligent pour les régates à la voile. Croise les données météo Météo-France, les marées et la topographie pour générer des recommandations tactiques de course en temps réel.",
            details: {
                features: "Briefing de course qui croise les prévisions météo, les marées et les caractéristiques du parcours pour dégager des options tactiques.",
                benefit: "L’application peut servir à travailler la prise de décision à partir de plusieurs sources et la justification d’un choix en situation d’incertitude.",
                example: "Comparer deux options de parcours pour un cas de régate et expliquer quelles données font pencher la décision.",
            },
            link: "https://regata-two.vercel.app/",
            tags: ["Next.js", "IA Claude", "Météo", "Navigation"]
        },
        {
            title: "ParcoursForm",
            description: "SaaS Next.js permettant aux formateurs de générer des parcours pédagogiques complets basés sur des compétences (RNCP/CQP). Création automatique de contenus (Cours, Quiz, Études de cas) via l'IA (Claude) et export en HTML standalone ou SCORM pour intégration LMS.",
            details: {
                features: "Génération de cours, quiz et études de cas à partir de compétences d’un référentiel RNCP ou CQP, avec export HTML ou SCORM.",
                benefit: "Le formateur dispose d’une trame pour aligner compétences visées, activités et évaluations, puis adapter les contenus à son public.",
                example: "Décliner une compétence en objectif de séance, choisir un cas qui la mobilise et vérifier qu’un exercice évalue le même geste professionnel.",
            },
            link: "#contact",
            tags: ["Next.js", "Supabase", "SaaS", "IA Pédagogique", "EdTech"]
        },
        {
            title: "Standard Téléphonique IA",
            description: "Déploiement d'un assistant vocal intelligent (Sarah) agissant comme standard téléphonique (Twilio + Vapi.ai). Qualification des appels en langage naturel et intégration automatisée via n8n pour les rapports post-appels sur Telegram.",
            details: {
                features: "Accueil vocal avec Twilio et Vapi.ai, qualification du motif d’appel et compte rendu transmis par n8n après l’appel.",
                benefit: "Ce cas d’usage permet d’étudier la qualification d’une demande client et les informations nécessaires pour assurer le suivi.",
                example: "À partir d’un scénario fictif, comparer deux comptes rendus d’appel et identifier celui qui permet une reprise correcte par un conseiller.",
            },
            link: "#contact",
            tags: ["Vapi.ai", "Twilio", "n8n", "Automatisation", "IA Vocale"]
        },
        {
            title: "Vos futurs projets...",
            description: "Des solutions sur mesure pour digitaliser vos processus de formation. Discutons-en ensemble !",
            link: "#contact",
            tags: ["Sur Mesure", "Innovation"]
        }
    ]
};
