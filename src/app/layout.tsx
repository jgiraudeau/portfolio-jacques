import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import { buildJsonLd } from './jsonld'

const inter = Inter({ subsets: ['latin'] })

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: {
    default: 'Jacques Giraudeau | Formateur IA & Numérique - Marseille / Cassis',
    template: '%s | Jacques Giraudeau'
  },
  description: 'Formateur IA & Numérique à Marseille et Cassis : formation à l\'IA générative, déploiement de LMS (Moodle, Chamilo) et applications pédagogiques pour les organismes de formation et le BTS NDRC.',
  keywords: ['Formateur IA', 'BTS NDRC', 'Ingénierie de formation', 'Moodle', 'Chamilo', 'LMS', 'Google Workspace Education', 'Marseille', 'Cassis', 'Pédagogie numérique'],
  authors: [{ name: 'Jacques Giraudeau' }],
  creator: 'Jacques Giraudeau',
  publisher: 'Jacques Giraudeau',
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  metadataBase: new URL('https://www.jacquesgiraudeau.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Jacques Giraudeau | Formateur IA & Numérique - Marseille',
    description: 'Formation à l\'IA générative, déploiement de LMS et applications pédagogiques pour les organismes de formation.',
    url: 'https://www.jacquesgiraudeau.com',
    siteName: 'Jacques Giraudeau',
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jacques Giraudeau | Formateur IA & Numérique - Marseille',
    description: 'Formation à l\'IA générative, déploiement de LMS et applications pédagogiques pour les organismes de formation.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  other: {
    'geo.region': 'FR-13',
    'geo.placename': 'Marseille, Cassis',
    'geo.position': '43.2965;5.3698', // Marseille Center
    'ICBM': '43.2965, 5.3698'
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = buildJsonLd()

  return (
    <html lang="fr" className={inter.className}>
      <head>
        {/* Google Analytics GA4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-W3N32V7NBL"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-W3N32V7NBL');
          `}
        </Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
