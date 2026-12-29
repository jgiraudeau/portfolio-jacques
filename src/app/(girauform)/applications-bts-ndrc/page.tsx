import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowDown, ArrowRight, Check, ExternalLink, Lock } from 'lucide-react'
import { ndrcApplicationLinks } from '../../data'
import RequestForm from '../request-form'
import styles from '../girauform.module.css'

const title = 'Applications pédagogiques BTS NDRC'
const description =
  'Huit applications IA et plateformes métier pour le BTS NDRC : simulations E4, tutoriels vidéo WordPress et PrestaShop, studio vidéo multiformat, création de cours, pilotage des épreuves et assistants RAG.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/applications-bts-ndrc' },
  openGraph: { title, description, url: '/applications-bts-ndrc' },
  twitter: { title, description, card: 'summary_large_image' },
}

type ApplicationItem = {
  title: string
  category: string
  tagline: string
  description: string
  highlights: string[]
  href: string
  ctaLabel: string
  restricted?: boolean
}

const applications: ApplicationItem[] = [
  {
    title: 'Cap Négo',
    category: 'Épreuve E4 · Simulation IA',
    tagline: 'Faites répéter l’oral de négociation-vente autant de fois que nécessaire.',
    description:
      'Vos étudiants préparent leur rendez-vous à partir d’une fiche de cas, négocient face à un client incarné par l’IA et reçoivent un débriefing immédiat calé sur les critères officiels de la grille E4.',
    highlights: [
      'Scénarios réalistes avec objections adaptatives',
      'Évaluation structurée sur les compétences de la grille E4',
      'Entraînement autonome avant les oraux blancs et CCF',
    ],
    href: ndrcApplicationLinks.capNego,
    ctaLabel: 'Accéder à Cap Négo',
  },
  {
    title: 'EduVideo Generator',
    category: 'Tutoriels CMS · E5B',
    tagline: 'Produisez en quelques minutes des tutoriels vidéo fidèles à vos vrais écrans.',
    description:
      'Un agent IA pilote directement WordPress ou PrestaShop pour capturer chaque manipulation réelle. Vous cadrez le plan avant capture, ajustez le storyboard et la voix off, puis exportez un MP4 synchronisé prêt pour vos cours.',
    highlights: [
      'Plan pédagogique modifiable avant lancement des captures',
      'Synchronisation exacte entre voix off naturelle et gestes à l’écran',
      'Sauvegarde automatique en MP4 dans votre Google Drive',
    ],
    href: ndrcApplicationLinks.eduVideo,
    ctaLabel: 'Accéder à EduVideo',
  },
  {
    title: 'Vidéo Factory',
    category: 'Production vidéo · Multiformat',
    tagline: 'Transformez vos scripts de cours en capsules vidéo prêtes pour la classe et le mobile.',
    description:
      'Rédigez ou importez un script pédagogique, découpez-le en scènes rythmées avec voix off neuronale en français et générez en un clic vos vidéos au format paysage, vertical, portrait ou carré.',
    highlights: [
      'Export multiformat : 16:9 (classe), 9:16 (mobile), 4:5 et 1:1',
      'Voix off française expressive et mise en scène dynamique',
      'Bibliothèque centralisée et export direct sur Google Drive',
    ],
    href: ndrcApplicationLinks.videoFactory,
    ctaLabel: 'Accéder à Vidéo Factory',
  },
  {
    title: 'ProfVirtuel',
    category: 'IA pédagogique · Cours & révisions',
    tagline: 'Accélérez la préparation de vos séances et offrez un tuteur IA aligné sur le référentiel.',
    description:
      'Conçu pour les formateurs et étudiants en BTS NDRC, ProfVirtuel génère des supports structurés à partir de votre base de connaissances et accompagne les apprenants sur les compétences métier et digitales.',
    highlights: [
      'Génération de cours et exercices exportables en PDF, Word ou Google Classroom',
      'Accompagnement pas à pas des étudiants sur WordPress, PrestaShop et le métier',
      'Assistant conversationnel calibré pour les exigences du BTS NDRC',
    ],
    href: ndrcApplicationLinks.profVirtuel,
    ctaLabel: 'Accéder à ProfVirtuel',
  },
  {
    title: 'Full NDRC',
    category: 'Pilotage · E4, E5B & E6',
    tagline: 'Réunissez le suivi des trois blocs d’épreuves dans une seule plateforme.',
    description:
      'Centralisez les parcours pédagogiques, le suivi de progression de chaque promotion et les espaces pratiques WordPress et PrestaShop afin que chaque activité soit clairement reliée à l’examen.',
    highlights: [
      'Vision consolidée de l’avancement étudiant sur E4, E5B et E6',
      'Parcours structurés par épreuve et par compétence',
      'Point d’entrée unique pour l’équipe pédagogique et les apprenants',
    ],
    href: ndrcApplicationLinks.fullNdrc,
    ctaLabel: 'Accéder à Full NDRC',
  },
  {
    title: 'NDRC Atelier',
    category: 'TP WordPress & PrestaShop · E5B',
    tagline: 'Déployez un site d’entraînement identique pour toute la classe sans perte de temps.',
    description:
      'Fini la préparation manuelle poste par poste : provisionnez automatiquement les boutiques PrestaShop et sites WordPress de vos étudiants (via WHM) et suivez leurs compétences numériques en temps réel.',
    highlights: [
      'Clonage en série de sites modèles pour toute une promotion',
      'Tableau de bord de suivi des compétences digitales par élève',
      'Des séances consacrées aux manipulations métier plutôt à la technique',
    ],
    href: ndrcApplicationLinks.ndrcAtelier,
    ctaLabel: 'Accéder à NDRC Atelier',
  },
  {
    title: 'Assistant WordPress',
    category: 'Assistant RAG · Autonomie TP',
    tagline: 'Débloquez vos étudiants en TP grâce à des réponses fiables et sourcées.',
    description:
      'Interrogé en langage naturel sur WordPress, Astra, Spectra et Yoast SEO, l’assistant répond exclusivement à partir de vos tutoriels indexés et renvoie vers la procédure exacte à appliquer.',
    highlights: [
      'Réponses ancrées dans les supports de cours, sans hors-sujet',
      'Citations précises des sources pour apprendre à vérifier',
      'Libère le formateur des questions techniques répétitives en classe',
    ],
    href: ndrcApplicationLinks.assistantWordPress,
    ctaLabel: 'Ouvrir l’Assistant WordPress',
    restricted: true,
  },
  {
    title: 'Assistant PrestaShop',
    category: 'Assistant RAG · E-commerce',
    tagline: 'Un guide documentaire 24/7 pour maîtriser le back-office PrestaShop.',
    description:
      'Catalogue, déclinaisons, transporteurs ou règles panier : vos étudiants posent leur question en séance ou en autonomie et obtiennent la marche à suivre sourcée dans la documentation pédagogique.',
    highlights: [
      'Procédures fiables pour les manipulations clés de l’épreuve E5B',
      'Références directes aux fiches supports indexées',
      'Favorise l’autonomie des apprenants en TP comme en révision',
    ],
    href: ndrcApplicationLinks.assistantPrestaShop,
    ctaLabel: 'Ouvrir l’Assistant PrestaShop',
    restricted: true,
  },
]

export default function ApplicationsPage() {
  return (
    <div className={styles.appsPage}>
      <div className={styles.requestLayout}>
        <section className={styles.hero} aria-labelledby="page-title">
          <p className={styles.eyebrow}>Pour les équipes pédagogiques BTS NDRC</p>
          <h1 id="page-title">Applications BTS NDRC</h1>
          <p className={styles.intro}>
            Huit outils IA et plateformes conçus sur le terrain pour faire pratiquer vos étudiants, préparer les épreuves E4, E5B et E6 et gagner un temps précieux sur la création de vos ressources.
          </p>
        </section>

        <RequestForm kind="demo" />

        <div className={styles.requestDetails}>
          <section className={styles.diagnosticSteps} aria-labelledby="atouts-suite">
            <h2 id="atouts-suite">Une suite pensée pour le terrain</h2>
            <ol className={styles.steps}>
              <li>
                <h3>Alignée référentiel</h3>
                <p>Chaque outil cible un geste clé des épreuves E4, E5B ou E6.</p>
              </li>
              <li>
                <h3>Prête pour la classe</h3>
                <p>Déployable rapidement pour vos promotions et vos formateurs.</p>
              </li>
              <li>
                <h3>Directement testable</h3>
                <p>Explorez chaque application en ligne ou demandez une démo guidée.</p>
              </li>
            </ol>
          </section>

          <div className={styles.compactLinks}>
            <a className={styles.textLink} href="#catalogue">
              Explorer les 8 applications <ArrowDown size={15} aria-hidden="true" />
            </a>
            <Link className={styles.textLink} href="/diagnostic-ia">
              Découvrir le diagnostic IA <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>

      <section className={styles.catalogSection} id="catalogue" aria-labelledby="catalogue-title">
        <header className={styles.catalogHeader}>
          <p className={styles.eyebrow}>Écosystème GirauForm · 8 applications</p>
          <h2 id="catalogue-title">Des outils concrets pour enseigner, entraîner et évaluer</h2>
          <p className={styles.catalogIntro}>
            Accédez directement à chaque projet pour le découvrir en situation réelle, ou réservez une démonstration personnalisée pour votre établissement.
          </p>
        </header>

        <div className={styles.catalogGrid}>
          {applications.map((application) => {
            const isExternal = application.href.startsWith('http')
            return (
              <article className={styles.appCard} key={application.title}>
                <div className={styles.appCardMeta}>
                  <span className={styles.appCategory}>{application.category}</span>
                  {application.restricted && (
                    <span className={styles.accessBadge}>
                      <Lock size={12} aria-hidden="true" /> Accès identifiants
                    </span>
                  )}
                </div>

                <h3 className={styles.appCardTitle}>{application.title}</h3>
                <p className={styles.appTagline}>{application.tagline}</p>
                <p className={styles.appDescription}>{application.description}</p>

                <ul className={styles.appHighlights}>
                  {application.highlights.map((item) => (
                    <li key={item}>
                      <Check size={15} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className={styles.appCardFooter}>
                  {isExternal ? (
                    <a
                      className={styles.appCta}
                      href={application.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {application.ctaLabel} <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  ) : (
                    <Link className={styles.appCta} href={application.href}>
                      {application.ctaLabel} <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  )}
                  <a className={styles.appDemoLink} href="#demande">
                    Demander une démo
                  </a>
                </div>
              </article>
            )
          })}
        </div>

        <aside className={styles.proCallout} aria-labelledby="livrets-ressources">
          <div>
            <p className={styles.eyebrow}>Offre de lancement 2027 · Bloc 1 &amp; Épreuve E4</p>
            <h2 id="livrets-ressources">Livrets interactifs BTS NDRC &amp; Cap Négo</h2>
            <p className={styles.appDescription}>
              Les 6 livrets élèves (18 chapitres, 247 exercices) restent définitivement gratuits. Testez pendant{' '}
              <strong>15 jours gratuits</strong> les livrets professeurs corrigés avec <strong>10 entretiens IA Cap Négo</strong>{' '}
              partagés, puis poursuivez sur un forfait de lancement 3 mois par classe.
            </p>
          </div>
          <div className={styles.proCalloutActions}>
            <Link className={styles.appCta} href="/espace-formateur-ndrc">
              Essai gratuit 15 jours <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <a
              className={styles.textLink}
              href="https://www.blog.jacquesgiraudeau.com/livrets-ndrc/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Livrets élèves gratuits <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </aside>

        <footer className={styles.catalogFooter}>
          <p className={styles.accessNote}>
            Les assistants WordPress et PrestaShop nécessitent des identifiants d’accès (fournis lors d’une démonstration ou d’un déploiement établissement).
          </p>
          <div className={styles.compactLinks}>
            <Link className={styles.textLink} href="/#projects">
              Voir tous les projets sur l’accueil <span aria-hidden="true">→</span>
            </Link>
            <Link className={styles.textLink} href="/diagnostic-ia">
              Découvrir le diagnostic IA <span aria-hidden="true">→</span>
            </Link>
          </div>
        </footer>
      </section>
    </div>
  )
}
