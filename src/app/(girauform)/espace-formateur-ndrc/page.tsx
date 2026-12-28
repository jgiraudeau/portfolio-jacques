import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BookOpen, Check, ExternalLink, Lock, LogOut, ShieldCheck } from 'lucide-react'
import styles from '../girauform.module.css'
import { getFormateurSession } from './auth'
import { getFormateurByEmail } from './db'
import { LIVRETS_NDRC, LIVRETS_PUBLIC_URL } from './livrets'
import RequestAccessForm from './request-access-form'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Espace Formateur — Livrets interactifs BTS NDRC',
  description:
    'Accès réservé aux enseignants et formateurs BTS NDRC : les 6 livrets interactifs (1re et 2e année, Bloc 1 · E4) en édition Formateur avec corrigés et mode vidéoprojection.',
  robots: { index: false, follow: false },
}

export default async function EspaceFormateurNdrcPage({
  searchParams,
}: {
  searchParams: Promise<{ erreur?: string }>
}) {
  const [rawSession, params] = await Promise.all([getFormateurSession(), searchParams])
  let session = rawSession
  let revokedInDb = false
  if (session) {
    const dbRow = await getFormateurByEmail(session.email).catch(() => null)
    if (dbRow?.status === 'revoked') {
      session = null
      revokedInDb = true
    }
  }
  const livrets1A = LIVRETS_NDRC.filter((item) => item.year === '1re année')
  const livrets2A = LIVRETS_NDRC.filter((item) => item.year === '2e année')

  if (session) {
    return (
      <div className={styles.appsPage}>
        <section className={styles.formateurBanner} aria-label="Session Formateur active">
          <div>
            <p className={styles.eyebrow}>
              <ShieldCheck size={15} aria-hidden="true" /> Édition Formateur active · Accès nominatif
            </p>
            <h1>Livrets interactifs BTS NDRC — Version Formateur</h1>
            <p className={styles.intro}>
              Connecté en tant que <strong>{session.name}</strong> ({session.organization} · {session.email}). Dans
              chaque livret, utilisez le bouton <strong>« Afficher les réponses »</strong> en bas à droite pour
              vidéoprojeter ou masquer instantanément tous les corrigés.
            </p>
          </div>
          <form method="post" action="/api/espace-formateur/logout">
            <button type="submit" className={styles.outlineButton}>
              <LogOut size={16} aria-hidden="true" /> Se déconnecter
            </button>
          </form>
        </section>

        <section className={styles.yearSection} aria-labelledby="annee-1">
          <header className={styles.yearHeader}>
            <h2 id="annee-1">1re année · Prospecter, négocier, préparer l’E4</h2>
            <span>3 livrets · 9 chapitres · 133 exercices corrigés</span>
          </header>
          <div className={styles.livretsGrid}>
            {livrets1A.map((livret) => (
              <article className={styles.livretCard} key={livret.slug}>
                <div className={styles.appCardMeta}>
                  <span className={styles.appCategory}>{livret.partLabel}</span>
                  <span className={styles.accessBadge}>{livret.exercisesCount} exercices</span>
                </div>
                <h3 className={styles.appCardTitle}>{livret.title}</h3>
                <p className={styles.appDescription}>{livret.subtitle}</p>
                <ul className={styles.livretChapters}>
                  {livret.chapters.map((chapter) => (
                    <li key={chapter}>{chapter}</li>
                  ))}
                </ul>
                <div className={styles.appCardFooter}>
                  <a className={styles.appCta} href={`/api/espace-formateur/livret/${livret.slug}`}>
                    Ouvrir le livret corrigé <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.yearSection} aria-labelledby="annee-2">
          <header className={styles.yearHeader}>
            <h2 id="annee-2">2e année · Négocier en situations complexes</h2>
            <span>3 livrets · 9 chapitres · 114 exercices corrigés</span>
          </header>
          <div className={styles.livretsGrid}>
            {livrets2A.map((livret) => (
              <article className={styles.livretCard} key={livret.slug}>
                <div className={styles.appCardMeta}>
                  <span className={styles.appCategory}>{livret.partLabel}</span>
                  <span className={styles.accessBadge}>{livret.exercisesCount} exercices</span>
                </div>
                <h3 className={styles.appCardTitle}>{livret.title}</h3>
                <p className={styles.appDescription}>{livret.subtitle}</p>
                <ul className={styles.livretChapters}>
                  {livret.chapters.map((chapter) => (
                    <li key={chapter}>{chapter}</li>
                  ))}
                </ul>
                <div className={styles.appCardFooter}>
                  <a className={styles.appCta} href={`/api/espace-formateur/livret/${livret.slug}`}>
                    Ouvrir le livret corrigé <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className={styles.proCallout} aria-labelledby="palier-2">
          <div>
            <p className={styles.eyebrow}>Aller plus loin avec votre équipe</p>
            <h2 id="palier-2">Pack Word (.docx) modifiables, Cap Négo &amp; Diagnostic IA</h2>
            <p className={styles.appDescription}>
              Vous souhaitez personnaliser les 12 fichiers Word (énoncés + corrigés 1A/2A) aux couleurs de votre
              établissement, faire jouer les cas du chapitre 9 à l’oral face à un client IA dans{' '}
              <strong>Cap Négo</strong>, ou organiser un <strong>Diagnostic IA</strong> pour votre équipe ?
            </p>
          </div>
          <div className={styles.proCalloutActions}>
            <Link className={styles.appCta} href="/applications-bts-ndrc#demande">
              Demander le pack .docx ou une démo <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link className={styles.textLink} href="/diagnostic-ia">
              Découvrir le Diagnostic IA →
            </Link>
            <a className={styles.textLink} href={LIVRETS_PUBLIC_URL} target="_blank" rel="noopener noreferrer">
              Version élève publique <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    )
  }

  const errorBanner =
    revokedInDb || params.erreur === 'acces-revoque'
      ? 'Cet accès Formateur a été suspendu. Contactez Jacques Giraudeau si vous pensez qu’il s’agit d’une erreur.'
      : params.erreur === 'limite-appareils'
        ? 'Cet accès nominatif a atteint sa limite d’appareils actifs (usage réservé à un seul enseignant). Contactez Jacques Giraudeau si vous changez de poste.'
        : params.erreur === 'lien-invalide'
          ? 'Ce lien d’accès est invalide, expiré ou a été révoqué. Vous pouvez effectuer une nouvelle demande ci-contre.'
          : params.erreur === 'session-requise'
            ? 'Ouvrez votre lien personnel reçu par e-mail (ou demandez un accès Formateur ci-contre) pour consulter les livrets corrigés.'
            : null

  return (
    <div className={styles.appsPage}>
      {errorBanner && (
        <p className={styles.sessionAlert} role="alert">
          <Lock size={16} aria-hidden="true" /> {errorBanner}
        </p>
      )}

      <div className={styles.requestLayout}>
        <section className={styles.hero} aria-labelledby="page-title">
          <p className={styles.eyebrow}>Édition Formateur · BTS NDRC Bloc 1 (Épreuve E4)</p>
          <h1 id="page-title">Livrets NDRC — Espace Formateur</h1>
          <p className={styles.intro}>
            Accédez gratuitement, après vérification de votre adresse professionnelle, aux{' '}
            <strong>6 livrets interactifs corrigés</strong> (1re et 2e année, 18 chapitres, 247 exercices, édition
            2026) avec mode vidéoprojection <em>Afficher / Masquer les réponses</em>.
          </p>
        </section>

        <RequestAccessForm />

        <div className={styles.requestDetails}>
          <section className={styles.diagnosticSteps} aria-labelledby="comment-acces">
            <h2 id="comment-acces">Comment obtenir votre accès</h2>
            <ol className={styles.steps}>
              <li>
                <h3>Votre demande</h3>
                <p>Renseignez votre e-mail académique (@ac-...) ou professionnel de CFA.</p>
              </li>
              <li>
                <h3>Validation rapide</h3>
                <p>Vérification du statut enseignant pour préserver les corrigés hors de portée des étudiants.</p>
              </li>
              <li>
                <h3>Accès direct 6 mois</h3>
                <p>Un lien personnel par e-mail, sans mot de passe, avec filigrane nominatif.</p>
              </li>
            </ol>
          </section>

          <ul className={styles.appHighlights}>
            <li>
              <Check size={15} aria-hidden="true" />
              <span>
                <strong>Palier 1 offert aux enseignants vérifiés</strong> : 6 livrets web corrigés en ligne (mode
                classe).
              </span>
            </li>
            <li>
              <Check size={15} aria-hidden="true" />
              <span>
                <strong>Palier 2 sur demande établissement</strong> : les 12 fichiers Word (.docx) énoncés &amp;
                corrigés personnalisables.
              </span>
            </li>
          </ul>

          <div className={styles.compactLinks}>
            <a className={styles.textLink} href={LIVRETS_PUBLIC_URL} target="_blank" rel="noopener noreferrer">
              <BookOpen size={15} aria-hidden="true" /> Voir la version élève en accès libre{' '}
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <Link className={styles.textLink} href="/applications-bts-ndrc">
              Découvrir les 8 applications BTS NDRC →
            </Link>
          </div>
        </div>
      </div>

      <section className={styles.catalogSection} aria-labelledby="apercu-livrets">
        <header className={styles.catalogHeader}>
          <p className={styles.eyebrow}>Contenu inclus · 6 livrets · 18 chapitres · 247 exercices</p>
          <h2 id="apercu-livrets">Aperçu du programme couvert (Édition 2026)</h2>
          <p className={styles.catalogIntro}>
            Entièrement actualisés (CSE, Egalim, L441-10, L221-10, prospection digitale, visio, financement,
            négociation complexe et cas de simulation E4). Les corrigés complets et calculs détaillés sont réservés
            aux formateurs connectés.
          </p>
        </header>

        <div className={styles.livretsGrid}>
          {LIVRETS_NDRC.map((livret) => (
            <article className={styles.livretCard} key={livret.slug}>
              <div className={styles.appCardMeta}>
                <span className={styles.appCategory}>
                  {livret.year} · {livret.partLabel}
                </span>
                <span className={styles.accessBadge}>
                  <Lock size={12} aria-hidden="true" /> {livret.exercisesCount} ex. corrigés
                </span>
              </div>
              <h3 className={styles.appCardTitle}>{livret.title}</h3>
              <p className={styles.appDescription}>{livret.subtitle}</p>
              <ul className={styles.livretChapters}>
                {livret.chapters.map((chapter) => (
                  <li key={chapter}>{chapter}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
