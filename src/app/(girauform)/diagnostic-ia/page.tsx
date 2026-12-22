import type { Metadata } from 'next'
import RequestForm from '../request-form'
import styles from './diagnostic.module.css'

const title = 'Diagnostic IA pour les équipes pédagogiques'
const description = 'Diagnostic IA pour CFA et organismes de formation. Un entretien, un questionnaire et un atelier de 90 minutes pour choisir les premiers usages à tester.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/diagnostic-ia' },
  openGraph: { title, description, url: '/diagnostic-ia' },
  twitter: { title, description, card: 'summary_large_image' },
}

const steps = [
  {
    title: 'Cadrer votre demande',
    duration: '20 min · offert',
    detail: 'Avec le responsable pédagogique, je précise la décision attendue et deux situations de travail à étudier.',
  },
  {
    title: 'Recueillir les pratiques de l’équipe',
    duration: '8 à 10 min par personne',
    detail: 'Un questionnaire court recueille les usages, les difficultés et les besoins des formateurs.',
  },
  {
    title: 'Observer les pratiques en atelier',
    duration: '90 min',
    detail: 'Sur un cas métier fictif, les formateurs vérifient une réponse de l’IA, la corrigent et décident comment l’utiliser en formation.',
  },
  {
    title: 'Restituer et décider',
    duration: 'Note écrite et échange de 45 min',
    detail: 'Nous choisissons jusqu’à trois priorités, les conditions d’essai et les critères qui permettront de juger les résultats.',
  },
]

export default function DiagnosticIaPage() {
  return (
    <div className={styles.layout}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>Pour les CFA et organismes de formation</p>
        <h1>Diagnostic IA pour votre équipe pédagogique</h1>
        <p className={styles.lead}>Quels usages de l’IA méritent un essai dans vos formations ? Je pars de vos pratiques et de vos contraintes pour définir avec vous les premières actions à tester.</p>
        <p className={styles.scope}>Premier échange offert <span aria-hidden="true">·</span> Diagnostic complet sur devis</p>
      </header>

      <div className={styles.request}>
        <RequestForm kind="diagnostic" />
        <section className={styles.deliverable} aria-labelledby="livrable">
          <h2 id="livrable">Ce que vous recevez</h2>
          <p>Une synthèse des pratiques observées, des usages à essayer ou à différer et un plan à 30 jours avec un responsable, une échéance et un critère de réussite par action.</p>
        </section>
      </div>

      <section className={styles.method} aria-labelledby="deroule">
        <h2 id="deroule">Comment se déroule le diagnostic ?</h2>
        <ol className={styles.steps}>
          {steps.map(({ title, duration, detail }) => (
            <li key={title}>
              <h3>{title}</h3>
              <span className={styles.duration}>{duration}</span>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
