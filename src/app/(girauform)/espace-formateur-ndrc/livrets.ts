export type LivretItem = {
  slug: string
  year: '1re année' | '2e année'
  partLabel: string
  title: string
  subtitle: string
  chapters: string[]
  exercisesCount: number
  filename: string
}

export const LIVRETS_PUBLIC_URL = 'https://www.blog.jacquesgiraudeau.com/livrets-ndrc/'

export const LIVRETS_NDRC: readonly LivretItem[] = [
  {
    slug: '1a-partie-1',
    year: '1re année',
    partLabel: 'Partie 1',
    title: 'Cibler et prospecter la clientèle',
    subtitle: 'Bloc 1 – Relation client et négociation-vente · avec le digital',
    chapters: [
      'Chapitre 1 – Préparer la prospection : connaître, cibler, constituer son fichier',
      'Chapitre 2 – Choisir sa démarche et prospecter en digital',
      'Chapitre 3 – Prospecter par téléphone, sur le terrain et en événement ; suivre et évaluer',
    ],
    exercisesCount: 44,
    filename: '1a-partie1.html',
  },
  {
    slug: '1a-partie-2',
    year: '1re année',
    partLabel: 'Partie 2',
    title: 'Négocier et accompagner la relation client',
    subtitle: 'Bloc 1 – Relation client et négociation-vente · en face à face et à distance',
    chapters: [
      'Chapitre 4 – Communiquer en situation commerciale',
      'Chapitre 5 – Conduire l’entretien de vente-négociation',
      'Chapitre 6 – Accompagner la relation client après la vente',
    ],
    exercisesCount: 47,
    filename: '1a-partie2.html',
  },
  {
    slug: '1a-partie-3',
    year: '1re année',
    partLabel: 'Partie 3',
    title: 'Préparer l’épreuve E4',
    subtitle: 'Bloc 1 – Événement commercial, information commerciale et cas de simulation',
    chapters: [
      'Chapitre 7 – Organiser et animer un événement commercial',
      'Chapitre 8 – Exploiter l’information commerciale et réussir l’épreuve E4',
      'Chapitre 9 – Cas de simulation de négociation-vente',
    ],
    exercisesCount: 42,
    filename: '1a-partie3.html',
  },
  {
    slug: '2a-partie-1',
    year: '2e année',
    partLabel: 'Partie 1',
    title: 'Adapter sa négociation au client',
    subtitle: 'Bloc 1 – Relation client et négociation-vente · particuliers, professionnels, revendeurs',
    chapters: [
      'Chapitre 1 – Diagnostiquer la situation de vente',
      'Chapitre 2 – Vendre au particulier',
      'Chapitre 3 – Vendre aux professionnels : entreprises, CSE, revendeurs',
    ],
    exercisesCount: 37,
    filename: '2a-partie1.html',
  },
  {
    slug: '2a-partie-2',
    year: '2e année',
    partLabel: 'Partie 2',
    title: 'Les ventes complexes',
    subtitle: 'Bloc 1 – Vente sur devis, vente d’un financement, négociation du prix',
    chapters: [
      'Chapitre 4 – La vente sur devis et la vente d’affaires',
      'Chapitre 5 – Vendre un financement',
      'Chapitre 6 – Négocier le prix et conclure dans les ventes complexes',
    ],
    exercisesCount: 37,
    filename: '2a-partie2.html',
  },
  {
    slug: '2a-partie-3',
    year: '2e année',
    partLabel: 'Partie 3',
    title: 'S’entraîner à l’épreuve E4',
    subtitle: 'Bloc 1 – Auto-évaluation et cas de simulation',
    chapters: [
      'Chapitre 7 – S’auto-évaluer et progresser en négociation',
      'Chapitre 8 – Cas de simulation : négocier avec les revendeurs et les distributeurs',
      'Chapitre 9 – Cas de simulation : ventes complexes aux entreprises',
    ],
    exercisesCount: 40,
    filename: '2a-partie3.html',
  },
] as const

export function findLivretBySlug(slug: string): LivretItem | undefined {
  return LIVRETS_NDRC.find((item) => item.slug === slug)
}
