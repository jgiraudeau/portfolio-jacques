import type { Metadata } from 'next'
import Link from 'next/link'
import { Database, Lock } from 'lucide-react'
import { getAdminSession } from '../auth'
import { getAdminConsoleData, isSupabaseConfigured } from '../db'
import styles from '../admin.module.css'
import AdminConsoleClient from './admin-console-client'
import AdminLoginForm from './admin-login-form'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Console Formateurs — Livrets BTS NDRC',
  robots: { index: false, follow: false },
}

export default async function AdminConsolePage({
  searchParams,
}: {
  searchParams: Promise<{ erreur?: string }>
}) {
  const [admin, params] = await Promise.all([getAdminSession(), searchParams])

  if (!admin) {
    return (
      <div className={styles.pageWrap}>
        {params.erreur === 'lien-invalide' && (
          <p className={styles.errorBanner} role="alert">
            <Lock size={15} aria-hidden="true" /> Ce lien de connexion administrateur a expiré ou n’est plus valide.
          </p>
        )}
        <AdminLoginForm />
      </div>
    )
  }

  if (!isSupabaseConfigured()) {
    return (
      <div className={styles.pageWrap}>
        <section className={styles.loginCard}>
          <p className={styles.kicker}>
            <Database size={15} aria-hidden="true" /> Configuration Supabase en attente
          </p>
          <h1>Console Formateurs prête — base à brancher</h1>
          <p className={styles.subtitle}>
            Ajoutez les deux variables serveur <code>FORMATEUR_SUPABASE_URL</code> et{' '}
            <code>FORMATEUR_SUPABASE_SERVICE_ROLE_KEY</code> sur Vercel (et appliquez{' '}
            <code>supabase/migrations/0001_console_formateurs.sql</code>) pour activer le suivi en direct des
            consultations et le contrôle multi-appareils.
          </p>
          <Link href="/espace-formateur-ndrc" className={styles.secondaryBtn}>
            ← Retour à l’Espace Formateur
          </Link>
        </section>
      </div>
    )
  }

  const data = await getAdminConsoleData()
  return (
    <div className={styles.pageWrap}>
      <AdminConsoleClient
        adminEmail={admin.email}
        formateurs={data.formateurs}
        recentEvents={data.recentEvents}
        totals={data.totals}
      />
    </div>
  )
}
