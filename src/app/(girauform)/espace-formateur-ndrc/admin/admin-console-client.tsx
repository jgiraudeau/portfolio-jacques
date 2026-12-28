'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  AlertTriangle,
  Check,
  Download,
  LogOut,
  Mail,
  Plus,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  UserX,
} from 'lucide-react'
import type { FormateurEventRow, FormateurWithStats } from '../db'
import styles from '../admin.module.css'

const LIVRET_CHIPS = [
  { slug: '1a-partie-1', label: '1A·P1' },
  { slug: '1a-partie-2', label: '1A·P2' },
  { slug: '1a-partie-3', label: '1A·P3' },
  { slug: '2a-partie-1', label: '2A·P1' },
  { slug: '2a-partie-2', label: '2A·P2' },
  { slug: '2a-partie-3', label: '2A·P3' },
] as const

const EVENT_LABELS: Record<FormateurEventRow['event_type'], string> = {
  request: 'Demande reçue',
  approved: 'Accès validé',
  session_open: 'Connexion',
  livret_view: 'Livret ouvert',
  device_blocked: 'Appareil bloqué',
  revoked: 'Accès révoqué',
  reactivated: 'Accès réactivé',
}

function formatDate(iso: string | null): string {
  if (!iso) return 'Jamais'
  try {
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

export default function AdminConsoleClient({
  adminEmail,
  formateurs,
  recentEvents,
  totals,
}: {
  adminEmail: string
  formateurs: FormateurWithStats[]
  recentEvents: FormateurEventRow[]
  totals: {
    activeCount: number
    pendingCount: number
    revokedCount: number
    views30d: number
    alertsCount: number
  }
}) {
  const router = useRouter()
  const [filter, setFilter] = useState<'all' | 'pending' | 'active' | 'alerts' | 'revoked'>('all')
  const [query, setQuery] = useState('')
  const [onlyAlertEvents, setOnlyAlertEvents] = useState(false)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<string>('')
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>(() =>
    Object.fromEntries(formateurs.map((f) => [f.id, f.notes])),
  )

  const filteredFormateurs = useMemo(() => {
    const q = query.trim().toLowerCase()
    return formateurs.filter((f) => {
      if (filter === 'pending' && f.status !== 'pending') return false
      if (filter === 'active' && f.status !== 'active') return false
      if (filter === 'revoked' && f.status !== 'revoked') return false
      if (filter === 'alerts' && f.blockedAttempts30d === 0 && f.distinctDevices7d < f.max_devices) {
        return false
      }
      if (!q) return true
      return (
        f.name.toLowerCase().includes(q) ||
        f.email.toLowerCase().includes(q) ||
        f.organization.toLowerCase().includes(q)
      )
    })
  }, [formateurs, filter, query])

  const visibleEvents = useMemo(() => {
    if (!onlyAlertEvents) return recentEvents
    return recentEvents.filter((e) => e.event_type === 'device_blocked' || e.event_type === 'revoked')
  }, [recentEvents, onlyAlertEvents])

  async function runAction(id: string, action: string, extra?: { notes?: string }) {
    setBusyId(`${id}:${action}`)
    setFeedback('')
    try {
      const response = await fetch('/api/espace-formateur/admin/action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, action, ...extra }),
      })
      const result = (await response.json().catch(() => null)) as { ok?: boolean; message?: string; error?: string } | null
      if (!response.ok) {
        throw new Error(result?.error || 'Action échouée.')
      }
      setFeedback(result?.message || 'Mise à jour effectuée.')
      router.refresh()
    } catch (reason) {
      setFeedback(reason instanceof Error ? reason.message : 'Erreur inattendue.')
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className={styles.console}>
      <header className={styles.topBar}>
        <div>
          <p className={styles.kicker}>
            <ShieldCheck size={15} aria-hidden="true" /> Console Formateurs · {adminEmail}
          </p>
          <h1>Suivi &amp; contrôle des Livrets BTS NDRC</h1>
        </div>
        <div className={styles.topActions}>
          <a className={styles.secondaryBtn} href="/api/espace-formateur/admin/export">
            <Download size={15} aria-hidden="true" /> Export CSV
          </a>
          <button type="button" className={styles.secondaryBtn} onClick={() => router.refresh()}>
            <RefreshCw size={15} aria-hidden="true" /> Actualiser
          </button>
          <form method="post" action="/api/espace-formateur/admin/logout">
            <button type="submit" className={styles.secondaryBtn}>
              <LogOut size={15} aria-hidden="true" /> Déconnexion
            </button>
          </form>
        </div>
      </header>

      <section className={styles.kpiGrid} aria-label="Indicateurs clés">
        <article className={styles.kpiCard}>
          <span>Formateurs actifs</span>
          <strong>{totals.activeCount}</strong>
        </article>
        <article className={styles.kpiCard}>
          <span>Demandes en attente</span>
          <strong>{totals.pendingCount}</strong>
        </article>
        <article className={styles.kpiCard}>
          <span>Ouvertures de livrets (30 j)</span>
          <strong>{totals.views30d}</strong>
        </article>
        <article className={`${styles.kpiCard} ${totals.alertsCount > 0 ? styles.kpiAlert : ''}`}>
          <span>Alertes multi-appareils</span>
          <strong>{totals.alertsCount}</strong>
        </article>
      </section>

      {feedback && (
        <p className={styles.feedbackBar} role="status">
          {feedback}
        </p>
      )}

      <section className={styles.toolbar} aria-label="Filtres formateurs">
        <div className={styles.filterPills}>
          {(
            [
              ['all', `Tous (${formateurs.length})`],
              ['pending', `En attente (${totals.pendingCount})`],
              ['active', `Actifs (${totals.activeCount})`],
              ['alerts', `Alertes (${totals.alertsCount})`],
              ['revoked', `Révoqués (${totals.revokedCount})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`${styles.pill} ${filter === key ? styles.pillActive : ''}`}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>
        <input
          type="search"
          className={styles.searchInput}
          placeholder="Rechercher un nom, lycée, CFA ou e-mail…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </section>

      <section className={styles.cardsList} aria-label="Liste des formateurs">
        {filteredFormateurs.length === 0 ? (
          <p className={styles.emptyState}>Aucun formateur ne correspond à ce filtre.</p>
        ) : (
          filteredFormateurs.map((f) => {
            const hasAlert = f.blockedAttempts30d > 0 || f.distinctDevices7d >= f.max_devices
            return (
              <article
                className={`${styles.teacherCard} ${hasAlert ? styles.teacherCardAlert : ''}`}
                key={f.id}
              >
                <div className={styles.teacherHeader}>
                  <div>
                    <div className={styles.teacherTitleRow}>
                      <h2>{f.name}</h2>
                      <span className={`${styles.statusBadge} ${styles[`status_${f.status}`]}`}>
                        {f.status === 'active'
                          ? 'Actif'
                          : f.status === 'pending'
                            ? 'En attente'
                            : 'Révoqué'}
                      </span>
                      {f.wants_docx && <span className={styles.docxBadge}>Intérêt .docx / démo</span>}
                      {hasAlert && (
                        <span className={styles.alertBadge}>
                          <AlertTriangle size={13} aria-hidden="true" />
                          {f.blockedAttempts30d > 0
                            ? `${f.blockedAttempts30d} blocage(s) appareil`
                            : 'Plafond appareils atteint'}
                        </span>
                      )}
                    </div>
                    <p className={styles.teacherMeta}>
                      <strong>{f.organization}</strong> · {f.email} · {f.years}
                    </p>
                    <p className={styles.teacherDates}>
                      Dernière visite : <strong>{formatDate(f.last_seen_at)}</strong> · Demande :{' '}
                      {formatDate(f.requested_at)}
                    </p>
                  </div>

                  <div className={styles.teacherActions}>
                    {f.status === 'pending' && (
                      <button
                        type="button"
                        className={styles.primaryBtn}
                        disabled={busyId !== null}
                        onClick={() => runAction(f.id, 'approve')}
                      >
                        <Check size={15} aria-hidden="true" /> Valider &amp; envoyer
                      </button>
                    )}
                    {f.status === 'active' && (
                      <>
                        <button
                          type="button"
                          className={styles.secondaryBtn}
                          disabled={busyId !== null}
                          onClick={() => runAction(f.id, 'resend')}
                        >
                          <Mail size={14} aria-hidden="true" /> Renvoyer le lien
                        </button>
                        <button
                          type="button"
                          className={styles.secondaryBtn}
                          disabled={busyId !== null}
                          onClick={() => runAction(f.id, 'add_devices')}
                        >
                          <Plus size={14} aria-hidden="true" /> +2 appareils
                        </button>
                        <button
                          type="button"
                          className={styles.dangerBtn}
                          disabled={busyId !== null}
                          onClick={() => runAction(f.id, 'revoke')}
                        >
                          <UserX size={14} aria-hidden="true" /> Révoquer
                        </button>
                      </>
                    )}
                    {f.status === 'revoked' && (
                      <button
                        type="button"
                        className={styles.secondaryBtn}
                        disabled={busyId !== null}
                        onClick={() => runAction(f.id, 'reactivate')}
                      >
                        <RotateCcw size={14} aria-hidden="true" /> Réactiver
                      </button>
                    )}
                  </div>
                </div>

                <div className={styles.teacherBody}>
                  <div>
                    <p className={styles.blockLabel}>Livrets consultés (30 j · {f.totalViews} ouvertures)</p>
                    <div className={styles.livretChips}>
                      {LIVRET_CHIPS.map((chip) => {
                        const count = f.viewsByLivret[chip.slug] || 0
                        return (
                          <span
                            key={chip.slug}
                            className={`${styles.livretChip} ${count > 0 ? styles.livretChipUsed : ''}`}
                          >
                            {chip.label} {count > 0 ? `(${count})` : ''}
                          </span>
                        )
                      })}
                    </div>
                  </div>

                  <div>
                    <p className={styles.blockLabel}>Contrôle appareils &amp; zones (30 j)</p>
                    <p className={styles.controlText}>
                      <strong>
                        {f.distinctDevices30d} / {f.max_devices}
                      </strong>{' '}
                      appareil(s) actif(s)
                      {f.recentLocations.length > 0 && ` · Zones : ${f.recentLocations.join(', ')}`}
                      {f.recentDevices.length > 0 && ` · ${f.recentDevices.join(', ')}`}
                    </p>
                  </div>
                </div>

                <div className={styles.notesRow}>
                  <input
                    type="text"
                    placeholder="Note de suivi commercial (ex. Relancée J+10 pour Cap Négo)…"
                    value={notesDraft[f.id] ?? ''}
                    onChange={(e) => setNotesDraft((prev) => ({ ...prev, [f.id]: e.target.value }))}
                  />
                  <button
                    type="button"
                    className={styles.secondaryBtn}
                    disabled={busyId !== null}
                    onClick={() => runAction(f.id, 'save_notes', { notes: notesDraft[f.id] ?? '' })}
                  >
                    Enregistrer note
                  </button>
                </div>
              </article>
            )
          })
        )}
      </section>

      <section className={styles.eventsSection} aria-labelledby="events-title">
        <header className={styles.eventsHeader}>
          <h2 id="events-title">Journal d’activité récent (50 derniers événements)</h2>
          <label className={styles.eventsFilter}>
            <input
              type="checkbox"
              checked={onlyAlertEvents}
              onChange={(e) => setOnlyAlertEvents(e.target.checked)}
            />
            <span>
              <ShieldAlert size={14} aria-hidden="true" /> Blocages et révocations uniquement
            </span>
          </label>
        </header>

        {visibleEvents.length === 0 ? (
          <p className={styles.emptyState}>Aucun événement enregistré pour le moment.</p>
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.eventsTable}>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Formateur</th>
                  <th>Événement</th>
                  <th>Livret</th>
                  <th>Appareil</th>
                  <th>Zone</th>
                </tr>
              </thead>
              <tbody>
                {visibleEvents.map((ev) => (
                  <tr
                    key={ev.id}
                    className={ev.event_type === 'device_blocked' ? styles.eventRowAlert : undefined}
                  >
                    <td>{formatDate(ev.created_at)}</td>
                    <td>{ev.email}</td>
                    <td>{EVENT_LABELS[ev.event_type]}</td>
                    <td>{ev.livret_slug || '—'}</td>
                    <td>{ev.device_label || '—'}</td>
                    <td>{ev.location_label || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}
