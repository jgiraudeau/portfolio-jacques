import { portfolioData } from './data'

const SITE_URL = 'https://www.jacquesgiraudeau.com'
const PERSON_ID = `${SITE_URL}/#person`
const SERVICE_ID = `${SITE_URL}/#service`
const JOB_TITLE = 'Formateur IA & Numérique'

// Fiche de la personne (entité principale pour Google et les IA)
function buildPerson() {
  const { personalInfo } = portfolioData
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: personalInfo.name,
    url: SITE_URL,
    image: `${SITE_URL}/images/profile.jpg`,
    email: `mailto:${personalInfo.email}`,
    jobTitle: JOB_TITLE,
    description: 'Formateur indépendant en IA générative et outils numériques pour les organismes de formation, Professeur Agrégé d\'Économie-Gestion, spécialiste des LMS (Moodle, Chamilo) et du BTS NDRC. Basé à Marseille et Cassis.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Marseille',
      addressRegion: 'Provence-Alpes-Côte d\'Azur',
      addressCountry: 'FR'
    },
    sameAs: [personalInfo.linkedin, 'https://blog.jacquesgiraudeau.com'],
    knowsLanguage: 'fr',
    knowsAbout: [
      'Intelligence Artificielle générative', 'Ingénierie pédagogique', 'Ingénierie de formation',
      'Formation de formateurs', 'LMS', 'Moodle', 'Chamilo', 'Google Workspace for Education',
      'BTS NDRC', 'Digital Learning', 'SCORM'
    ],
    hasCredential: [
      { '@type': 'EducationalOccupationalCredential', name: 'Agrégation Économie-Gestion option Marketing' },
      { '@type': 'EducationalOccupationalCredential', name: 'Master 2 Ingénierie de la Formation à Distance' }
    ],
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Université Rennes 1' },
      { '@type': 'CollegeOrUniversity', name: 'KEDGE Business School' }
    ]
  }
}

// Une offre de service
function offer(name: string, description: string) {
  return { '@type': 'Offer', itemOffered: { '@type': 'Service', name, description } }
}

// Activité de formation (services, zone d'intervention)
function buildService() {
  const { personalInfo } = portfolioData
  return {
    '@type': 'ProfessionalService',
    '@id': SERVICE_ID,
    name: 'Jacques Giraudeau – Formation IA & Numérique',
    url: SITE_URL,
    image: `${SITE_URL}/images/profile.jpg`,
    email: personalInfo.email,
    telephone: personalInfo.phone.replace(/ /g, '').replace(/^0/, '+33'),
    founder: { '@id': PERSON_ID },
    address: { '@type': 'PostalAddress', addressLocality: 'Marseille', addressRegion: 'Provence-Alpes-Côte d\'Azur', addressCountry: 'FR' },
    areaServed: [
      { '@type': 'City', name: 'Marseille' },
      { '@type': 'City', name: 'Cassis' },
      { '@type': 'AdministrativeArea', name: 'Provence-Alpes-Côte d\'Azur' },
      { '@type': 'Country', name: 'France' }
    ],
    availableChannel: { '@type': 'ServiceChannel', name: 'Présentiel (Marseille, Cassis, PACA) et distanciel (France entière)' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services de formation',
      itemListElement: [
        offer('Formation à l\'IA générative', 'Formation des équipes pédagogiques à l\'usage de l\'IA générative (ChatGPT, Claude, Gemini) pour créer des contenus et accompagner les apprenants.'),
        offer('Déploiement et administration de LMS', 'Mise en place, paramétrage et administration de plateformes Moodle, Chamilo et Google Workspace for Education.'),
        offer('Formation de formateurs', 'Accompagnement au changement et adoption réelle des outils numériques par les équipes de formateurs.'),
        offer('Applications pédagogiques sur mesure', 'Conception d\'applications web et d\'assistants IA pour les centres de formation et le BTS NDRC.')
      ]
    }
  }
}

// Liste des applications réalisées (liens publics uniquement)
function buildProjects() {
  const projects = portfolioData.projects.filter((p) => p.link.startsWith('http'))
  return {
    '@type': 'ItemList',
    '@id': `${SITE_URL}/#projects`,
    name: 'Applications pédagogiques et projets de Jacques Giraudeau',
    itemListElement: projects.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'SoftwareApplication',
        name: p.title,
        description: p.description,
        url: p.link,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Web',
        author: { '@id': PERSON_ID }
      }
    }))
  }
}

// Graphe complet injecté dans le layout
export function buildJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: 'Jacques Giraudeau', inLanguage: 'fr-FR', publisher: { '@id': PERSON_ID } },
      buildPerson(),
      buildService(),
      buildProjects()
    ]
  }
}
