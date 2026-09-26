import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  fr: {
    translation: {
      nav: {
        services: "Services",
        projects: "Projets",
        contact: "Contact",
        cta: "Démarrer un Projet",
      },
      hero: {
        badge: "DISPONIBLE POUR DE NOUVEAUX PROJETS",
        title1: "Nous Concevons",
        title2: "l'Excellence Numérique",
        description:
          "Nous créons des sites web, des applications mobiles et des solutions d'intelligence artificielle à la pointe de la technologie.",
        ctaPrimary: "Voir nos Projets",
        ctaSecondary: "Nous Contacter",
        statProjects: "Projets",
        statSatisfaction: "Satisfaction",
        statTechnologies: "Technologies",
        scroll: "Défiler",
      },
      services: {
        label: "// Ce Que Nous Faisons",
        title1: "Des solutions numériques",
        title2: "complètes",
        description:
          "De la conception au déploiement, nous livrons des produits numériques performants et impactants.",
        closeLabel: "Fermer",
        techLabel: "Technologies",
        approachLabel: "Notre Approche",
        web: {
          title: "Développement Web",
          description:
            "Sites web personnalisés construits avec des frameworks modernes, optimisés pour la performance et conçus pour convertir.",
          modal: {
            fullDescription:
              "Nous concevons et développons des sites web sur mesure, des landing pages aux plateformes complexes. Chaque projet est optimisé pour la performance, le référencement naturel et l'expérience utilisateur, avec un design responsive qui s'adapte à tous les écrans.",
            approach: [
              "Audit et analyse des besoins métier",
              "Design UI/UX sur mesure",
              "Développement frontend avec React ou Next.js",
              "Intégration backend et API REST/GraphQL",
              "Optimisation SEO et performance (Core Web Vitals)",
              "Déploiement et maintenance continue",
            ],
            technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
          },
        },
        mobile: {
          title: "Applications Mobiles",
          description:
            "Applications mobiles natives et cross-platform offrant des expériences fluides sur tous les appareils.",
          modal: {
            fullDescription:
              "Nous développons des applications mobiles natives et cross-platform qui offrent des performances optimales et une expérience utilisateur fluide. De la conception à la publication sur les stores, nous accompagnons chaque étape du projet.",
            approach: [
              "Prototypage et wireframes interactifs",
              "Design d'interface adapté iOS et Android",
              "Développement cross-platform avec Flutter ou Ionic",
              "Intégration d'APIs et services backend",
              "Tests sur dispositifs réels",
              "Publication App Store et Google Play",
            ],
            technologies: ["Flutter", "Ionic", "React Native", "Firebase", "Swift", "Kotlin"],
          },
        },
        webapp: {
          title: "Logiciels",
          description:
            "Logiciels évolutifs et robustes avec logique métier complexe et capacités temps réel.",
          modal: {
            fullDescription:
              "Nous créons des logiciels métier robustes et évolutifs adaptés aux besoins spécifiques de votre entreprise. Nos solutions intègrent une logique métier complexe, des tableaux de bord analytiques et des fonctionnalités temps réel pour optimiser vos opérations.",
            approach: [
              "Analyse approfondie des processus métier",
              "Architecture logicielle évolutive",
              "Développement de modules fonctionnels",
              "Tableaux de bord et reporting avancé",
              "Intégration avec les systèmes existants",
              "Formation et support technique",
            ],
            technologies: ["Next.js", "NestJS", "Spring Boot", "PostgreSQL", "Redis", "Docker"],
          },
        },
        ai: {
          title: "Intelligence Artificielle",
          description:
            "Solutions IA incluant modèles de machine learning, traitement du langage naturel et automatisation intelligente.",
          modal: {
            fullDescription:
              "Nous intégrons l'intelligence artificielle au cœur de vos produits pour automatiser les processus, analyser les données et offrir des expériences personnalisées. Du machine learning au traitement du langage naturel, nous exploitons les dernières avancées de l'IA.",
            approach: [
              "Audit des données et identification des cas d'usage IA",
              "Conception et entraînement de modèles ML",
              "Intégration d'APIs IA (OpenAI, Google AI)",
              "Traitement du langage naturel (NLP)",
              "Chatbots et assistants intelligents",
              "Analyses prédictives et recommandations",
            ],
            technologies: ["Python", "TensorFlow", "OpenAI", "LangChain", "FastAPI", "Pinecone"],
          },
        },
        learnMore: "En savoir plus",
      },
      projects: {
        label: "// Réalisations",
        title1: "Des projets qui",
        title2: "livrent",
        description:
          "Une sélection de travaux récents illustrant nos capacités à travers différentes technologies et industries.",
        featuresLabel: "Fonctionnalités clés",
        techLabel: "Technologies",
        closeLabel: "Fermer",
        carWash: {
          category: "Logiciel de Gestion",
          description:
            "Système de gestion complet pour stations de lavage auto avec réservations, suivi financier, gestion des employés et analyses IA.",
          modal: {
            fullDescription:
              "Plateforme complète de gestion de stations de lavage automobile conçue pour optimiser chaque aspect des opérations quotidiennes. Intègre l'intelligence artificielle pour fournir des analyses prédictives et des recommandations d'optimisation en temps réel.",
            role: "Développement Full-Stack",
            features: [
              "Tableau de bord avec indicateurs en temps réel",
              "Gestion des réservations et planification",
              "Base de données clients avec historique des services",
              "Gestion des employés et planification des horaires",
              "Suivi d'inventaire des produits et équipements",
              "Système de coupons et promotions",
              "Monitoring des stations de lavage",
              "Analyses financières et rapports IA",
            ],
          },
        },
        myChurch: {
          category: "Application Mobile",
          description:
            "Application de géolocalisation d'églises et groupes de prière à proximité avec recherche, carte interactive et suivi communautaire.",
          modal: {
            fullDescription:
              "Application mobile de découverte communautaire permettant aux croyants de trouver des églises et groupes de prière à proximité. Utilise la géolocalisation pour afficher une carte interactive avec filtres de recherche avancés et fonctionnalités sociales.",
            role: "Développement Mobile",
            features: [
              "Recherche d'églises par géolocalisation",
              "Carte interactive avec marqueurs",
              "Filtres : églises, groupes de prière",
              "Fiches détaillées des lieux de culte",
              "Horaires des services et événements",
              "Navigation et itinéraires intégrés",
            ],
          },
        },
        myLis: {
          category: "Système d'Entreprise",
          description:
            "Système d'exploitation d'entreprise avec interface bureau intégrée regroupant tous les outils de gestion sur une plateforme unifiée.",
          modal: {
            fullDescription:
              "Système d'exploitation d'entreprise révolutionnaire offrant une interface bureau complète dans le navigateur. Regroupe l'ensemble des outils de gestion de l'entreprise — ressources humaines, comptabilité, projets, communication — dans une plateforme unifiée et intuitive.",
            role: "Architecture & Développement Full-Stack",
            features: [
              "Interface bureau avec lanceur d'applications",
              "Système de gestion de fenêtres",
              "Suite d'outils de gestion intégrée",
              "Gestion documentaire centralisée",
              "Outils de communication internes",
              "Suivi de projets et tâches",
              "Tableau de bord analytique",
            ],
          },
        },
        lisApp: {
          category: "Application Mobile",
          description:
            "Application de mise en relation entre particuliers et professionnels de tous les domaines pour faciliter l'accès aux services.",
          modal: {
            fullDescription:
              "Marketplace de services connectant particuliers et professionnels de tous les domaines. Simplifie la recherche, la réservation et le suivi de prestations grâce à une interface intuitive et un système de notation transparent.",
            role: "Développement Mobile",
            features: [
              "Annuaire de prestataires par catégorie",
              "Profils professionnels détaillés",
              "Système de réservation et planification",
              "Évaluations et avis vérifiés",
              "Messagerie intégrée",
              "Recherche géolocalisée des services",
            ],
          },
        },
      },
      contact: {
        label: "// Nous Contacter",
        title1: "Construisons quelque chose",
        title2: "d'extraordinaire",
        description:
          "Prêt à transformer votre vision en réalité ? Nous sommes là pour vous accompagner dans votre transformation numérique.",
        location: "Disponible dans le monde entier",
        formName: "Nom",
        formEmail: "Email",
        formDetails: "Détails du Projet",
        formNamePlaceholder: "Votre nom",
        formEmailPlaceholder: "vous@entreprise.com",
        formDetailsPlaceholder: "Parlez-nous de votre projet...",
        formSubmit: "Envoyer le Message",
      },
      globe: {
        label: "// Présence Mondiale",
        title1: "Des clients sur",
        title2: "tous les continents",
        description:
          "Nous accompagnons des entreprises à travers le monde, de l'Afrique à l'Amérique du Nord en passant par l'Europe.",
        countries: {
          cameroon: "Cameroun",
          france: "France",
          dubai: "Dubaï",
          canada: "Canada",
          mauritius: "Île Maurice",
          ivoryCoast: "Côte d'Ivoire",
        },
      },
      trustedBy: {
        title: "Ils nous font confiance",
      },
      footer: {
        description:
          "L'excellence numérique à travers des solutions web, mobiles et IA innovantes.",
        navigation: "Navigation",
        servicesTitle: "Services",
        webDev: "Développement Web",
        mobileApps: "Applications Mobiles",
        webApps: "Logiciels",
        aiSolutions: "Solutions IA",
        rights: "Tous droits réservés.",
        tagline: "CONÇU AVEC PRÉCISION",
      },
    },
  },
  en: {
    translation: {
      nav: {
        services: "Services",
        projects: "Projects",
        contact: "Contact",
        cta: "Start a Project",
      },
      hero: {
        badge: "AVAILABLE FOR NEW PROJECTS",
        title1: "We Engineer",
        title2: "Digital Excellence",
        description:
          "We craft cutting-edge websites, mobile applications, and AI-powered solutions that push the boundaries of what's possible.",
        ctaPrimary: "View Our Work",
        ctaSecondary: "Get In Touch",
        statProjects: "Projects",
        statSatisfaction: "Satisfaction",
        statTechnologies: "Technologies",
        scroll: "Scroll",
      },
      services: {
        label: "// What We Do",
        title1: "Comprehensive digital",
        title2: "solutions",
        description:
          "From concept to deployment, we deliver end-to-end digital products engineered for performance and impact.",
        closeLabel: "Close",
        techLabel: "Technologies",
        approachLabel: "Our Approach",
        web: {
          title: "Web Development",
          description:
            "Custom websites built with modern frameworks, optimized for performance and designed to convert visitors into customers.",
          modal: {
            fullDescription:
              "We design and develop custom websites, from landing pages to complex platforms. Every project is optimized for performance, SEO, and user experience, with responsive design that adapts to all screen sizes.",
            approach: [
              "Business needs audit and analysis",
              "Custom UI/UX design",
              "Frontend development with React or Next.js",
              "Backend integration and REST/GraphQL APIs",
              "SEO and performance optimization (Core Web Vitals)",
              "Deployment and ongoing maintenance",
            ],
            technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
          },
        },
        mobile: {
          title: "Mobile Applications",
          description:
            "Native and cross-platform mobile apps that deliver seamless experiences across all devices and platforms.",
          modal: {
            fullDescription:
              "We build native and cross-platform mobile applications that deliver optimal performance and a smooth user experience. From design to store publication, we guide every step of the project.",
            approach: [
              "Interactive prototyping and wireframes",
              "Interface design for iOS and Android",
              "Cross-platform development with Flutter or Ionic",
              "API and backend service integration",
              "Testing on real devices",
              "App Store and Google Play publication",
            ],
            technologies: ["Flutter", "Ionic", "React Native", "Firebase", "Swift", "Kotlin"],
          },
        },
        webapp: {
          title: "Software",
          description:
            "Scalable, robust software with complex business logic, real-time capabilities, and intuitive interfaces.",
          modal: {
            fullDescription:
              "We create robust, scalable business software tailored to your company's specific needs. Our solutions integrate complex business logic, analytical dashboards, and real-time features to optimize your operations.",
            approach: [
              "In-depth business process analysis",
              "Scalable software architecture",
              "Functional module development",
              "Advanced dashboards and reporting",
              "Integration with existing systems",
              "Training and technical support",
            ],
            technologies: ["Next.js", "NestJS", "Spring Boot", "PostgreSQL", "Redis", "Docker"],
          },
        },
        ai: {
          title: "Artificial Intelligence",
          description:
            "AI-powered solutions including machine learning models, natural language processing, and intelligent automation.",
          modal: {
            fullDescription:
              "We integrate artificial intelligence at the core of your products to automate processes, analyze data, and deliver personalized experiences. From machine learning to NLP, we leverage the latest AI advancements.",
            approach: [
              "Data audit and AI use case identification",
              "ML model design and training",
              "AI API integration (OpenAI, Google AI)",
              "Natural Language Processing (NLP)",
              "Chatbots and intelligent assistants",
              "Predictive analytics and recommendations",
            ],
            technologies: ["Python", "TensorFlow", "OpenAI", "LangChain", "FastAPI", "Pinecone"],
          },
        },
        learnMore: "Learn more",
      },
      projects: {
        label: "// Selected Work",
        title1: "Projects that",
        title2: "deliver",
        description:
          "A selection of recent work showcasing our capabilities across different technologies and industries.",
        featuresLabel: "Key Features",
        techLabel: "Technologies",
        closeLabel: "Close",
        carWash: {
          category: "Management Software",
          description:
            "Complete car wash station management system with reservations, financial tracking, employee management, and AI-powered analytics.",
          modal: {
            fullDescription:
              "A comprehensive car wash station management platform designed to optimize every aspect of daily operations. Integrates artificial intelligence to deliver predictive analytics and real-time optimization recommendations.",
            role: "Full-Stack Development",
            features: [
              "Real-time dashboard with key metrics",
              "Reservation management and scheduling",
              "Client database with service history",
              "Employee management and shift planning",
              "Inventory tracking for supplies and equipment",
              "Coupon and promotion system",
              "Car wash station monitoring",
              "Financial analytics and AI-powered reports",
            ],
          },
        },
        myChurch: {
          category: "Mobile App",
          description:
            "Church and prayer group discovery app with geolocation, interactive map, search, and community engagement features.",
          modal: {
            fullDescription:
              "A community discovery mobile app enabling believers to find nearby churches and prayer groups. Uses geolocation to display an interactive map with advanced search filters and social features.",
            role: "Mobile Development",
            features: [
              "Church search by geolocation",
              "Interactive map with markers",
              "Filters: churches, prayer groups",
              "Detailed place of worship profiles",
              "Service times and event schedules",
              "Built-in navigation and directions",
            ],
          },
        },
        myLis: {
          category: "Enterprise System",
          description:
            "Enterprise operating system with an integrated desktop interface, bringing all management tools together on a unified platform.",
          modal: {
            fullDescription:
              "A revolutionary enterprise operating system offering a full desktop interface in the browser. Unifies all company management tools — HR, accounting, projects, communication — into a single intuitive platform.",
            role: "Architecture & Full-Stack Development",
            features: [
              "Desktop interface with app launcher",
              "Window management system",
              "Integrated management tool suite",
              "Centralized document management",
              "Internal communication tools",
              "Project and task tracking",
              "Analytics dashboard",
            ],
          },
        },
        lisApp: {
          category: "Mobile App",
          description:
            "Service marketplace connecting individuals with professionals across all industries for easy access to services.",
          modal: {
            fullDescription:
              "A service marketplace connecting individuals with professionals across all industries. Simplifies finding, booking, and tracking services through an intuitive interface and transparent rating system.",
            role: "Mobile Development",
            features: [
              "Service provider directory by category",
              "Detailed professional profiles",
              "Booking and scheduling system",
              "Verified ratings and reviews",
              "Built-in messaging",
              "Geolocation-based service search",
            ],
          },
        },
      },
      contact: {
        label: "// Get In Touch",
        title1: "Let's build something",
        title2: "extraordinary",
        description:
          "Ready to transform your vision into reality? We're here to help you navigate the digital frontier.",
        location: "Available Worldwide",
        formName: "Name",
        formEmail: "Email",
        formDetails: "Project Details",
        formNamePlaceholder: "Your name",
        formEmailPlaceholder: "you@company.com",
        formDetailsPlaceholder: "Tell us about your project...",
        formSubmit: "Send Message",
      },
      globe: {
        label: "// Global Presence",
        title1: "Clients across",
        title2: "every continent",
        description:
          "We partner with businesses worldwide, from Africa to North America and across Europe.",
        countries: {
          cameroon: "Cameroon",
          france: "France",
          dubai: "Dubai",
          canada: "Canada",
          mauritius: "Mauritius",
          ivoryCoast: "Ivory Coast",
        },
      },
      trustedBy: {
        title: "They trust us",
      },
      footer: {
        description:
          "Engineering digital excellence through innovative web, mobile, and AI solutions.",
        navigation: "Navigation",
        servicesTitle: "Services",
        webDev: "Web Development",
        mobileApps: "Mobile Apps",
        webApps: "Software",
        aiSolutions: "AI Solutions",
        rights: "All rights reserved.",
        tagline: "ENGINEERED WITH PRECISION",
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "fr",
  fallbackLng: "fr",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
