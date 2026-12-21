import type { Metadata } from 'next'
import Link from 'next/link'
import { ndrcApplicationLinks } from '../../data'
import { contactEmail, contactLink } from '../contact'
import styles from '../girauform.module.css'

const title = 'Applications pédagogiques BTS NDRC'
const description = 'Des applications pour accompagner les étudiants en BTS NDRC, suivre les épreuves et pratiquer WordPress ou PrestaShop.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/applications-bts-ndrc' },
  openGraph: { title, description, url: '/applications-bts-ndrc' },
  twitter: { title, description, card: 'summary_large_image' },
}

const applications = [
  {
    title: 'Full NDRC',
    description: 'Suivi des épreuves E4, E5B et E6.',
    href: ndrcApplicationLinks.fullNdrc,
  },
  {
    title: 'NDRC Atelier',
    description: 'Sites d’entraînement pour les TP.',
    href: ndrcApplicationLinks.ndrcAtelier,
  },
  {
    title: 'Assistant WordPress',
    description: 'Réponses avec sources.',
    href: ndrcApplicationLinks.assistantWordPress,
  },
  {
    title: 'Assistant PrestaShop',
    description: 'Réponses avec sources.',
    href: ndrcApplicationLinks.assistantPrestaShop,
  },
]

export default function ApplicationsPage() {
  return (
    <div className={styles.compact}>
      <section className={styles.hero} aria-labelledby="page-title">
        <p className={styles.eyebrow}>Pour les équipes pédagogiques</p>
        <h1 id="page-title">Applis BTS NDRC</h1>
        <div className={styles.contact}>
          <a className={styles.button} href={contactLink('Démo BTS NDRC', 'Application ou usage à découvrir :')}>Demander une démonstration</a>
          <p className={styles.email}>{contactEmail}</p>
        </div>
      </section>

      <ul className={styles.applications} aria-label="Applications et usages pédagogiques">
        {applications.map((application) => (
          <li className={styles.application} key={application.title}>
            <Link className={styles.applicationLink} href={application.href}>
              <h2>{application.title} <span aria-hidden="true">→</span></h2>
              <p>{application.description}</p>
            </Link>
          </li>
        ))}
      </ul>

      <p className={styles.accessNote}>Les assistants nécessitent des identifiants.</p>
      <div className={styles.compactLinks}>
        <Link className={styles.textLink} href="/#projects">Voir les fiches détaillées <span aria-hidden="true">→</span></Link>
        <Link className={styles.textLink} href="/diagnostic-ia">Découvrir le diagnostic IA <span aria-hidden="true">→</span></Link>
      </div>
    </div>
  )
}
