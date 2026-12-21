import type { Metadata } from 'next'
import Link from 'next/link'
import { contactEmail, contactLink } from '../contact'
import styles from '../girauform.module.css'

const title = 'Diagnostic IA pour les équipes pédagogiques'
const description = 'Un diagnostic destiné aux CFA et organismes de formation pour identifier les usages de l’IA à travailler en équipe et préparer une proposition sur mesure.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/diagnostic-ia' },
  openGraph: { title, description, url: '/diagnostic-ia' },
  twitter: { title, description, card: 'summary_large_image' },
}

const requestLink = contactLink('Diagnostic IA', 'Besoin de l’équipe pédagogique :')

export default function DiagnosticIaPage() {
  return (
    <div className={styles.compact}>
      <section className={styles.hero} aria-labelledby="page-title">
        <p className={styles.eyebrow}>Pour les CFA et organismes de formation</p>
        <h1 id="page-title">Diagnostic IA</h1>
        <p className={styles.intro}>Évaluez les besoins de votre équipe pour préparer une formation ou un accompagnement sur mesure.</p>
        <div className={styles.contact}>
          <a className={styles.button} href={requestLink}>Demander un diagnostic IA</a>
          <p className={styles.email}>{contactEmail}</p>
        </div>
      </section>

      <section className={styles.diagnosticSteps} aria-labelledby="deroule">
        <h2 id="deroule">Le diagnostic en trois étapes</h2>
        <ol className={styles.steps}>
          <li><h3>Votre demande</h3><p>Votre établissement et vos besoins.</p></li>
          <li><h3>Notre échange</h3><p>Vos usages, priorités et contraintes.</p></li>
          <li><h3>Ma proposition</h3><p>Objectifs, cas pratiques et format.</p></li>
        </ol>
      </section>

      <Link className={styles.textLink} href="/applications-bts-ndrc">Voir des exemples en BTS NDRC <span aria-hidden="true">→</span></Link>
    </div>
  )
}
