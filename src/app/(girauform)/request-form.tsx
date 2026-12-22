'use client'

import { useId, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { contactEmail, demoApplications, type RequestKind } from './contact'
import styles from './girauform.module.css'

export default function RequestForm({ kind }: { kind: RequestKind }) {
  const titleId = useId()
  const applicationId = useId()
  const sending = useRef(false)
  const requestId = useRef<string | null>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')
  const demo = kind === 'demo'
  const title = demo ? 'Demander une démonstration' : 'Demander un diagnostic IA'

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending.current) return
    sending.current = true
    setStatus('sending')
    setError('')
    const form = event.currentTarget
    const body = new URLSearchParams()
    for (const [key, value] of new FormData(form)) body.set(key, String(value))
    requestId.current ??= crypto.randomUUID()
    body.set('requestId', requestId.current)

    try {
      const response = await fetch(form.action, { method: 'POST', body })
      if (!response.ok) {
        const result = await response.json().catch(() => null)
        throw new Error(result?.error || 'L’envoi est momentanément indisponible. Réessayez dans quelques instants.')
      }
      form.reset()
      setStatus('sent')
    } catch (reason) {
      setError(reason instanceof TypeError ? 'La connexion a été interrompue. Vérifiez votre accès à Internet et réessayez.' :
        reason instanceof Error ? reason.message : 'L’envoi a échoué. Réessayez dans quelques instants.')
      setStatus('error')
    } finally {
      sending.current = false
    }
  }

  return (
    <section className={styles.requestPanel} id="demande" aria-labelledby={titleId}>
      <h2 id={titleId}>{title}</h2>
      {status === 'sent' ? (
        <div className={styles.requestSuccess} role="status">
          <Check size={23} aria-hidden="true" />
          <div><strong>Votre demande a bien été envoyée.</strong><p>Jacques Giraudeau vous répondra à l’adresse indiquée.</p></div>
        </div>
      ) : (
        <form action="/api/demandes" method="post" onSubmit={submit} aria-busy={status === 'sending'} className={styles.requestForm}>
          <input type="hidden" name="kind" value={kind} />
          <div className={styles.requestFields}>
            <label>Prénom et nom<input name="name" autoComplete="name" required maxLength={100} /></label>
            <label>E-mail professionnel<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
            <label>Établissement<input name="organization" autoComplete="organization" required maxLength={180} /></label>
            {demo && <div className={styles.requestField}>
              <label htmlFor={applicationId}>Application</label>
              <select id={applicationId} name="application" defaultValue="Cap Négo">{demoApplications.map(app => <option key={app}>{app}</option>)}</select>
            </div>}
          </div>
          <label>
            {demo ? 'Votre contexte pédagogique' : 'Les besoins de votre équipe'}
            <textarea name="message" rows={3} minLength={10} maxLength={3000} required placeholder={demo ? 'Ex. Préparer l’épreuve E4 avec une classe de BTS NDRC.' : 'Ex. Accompagner les formateurs dans la création de supports pédagogiques.'} />
          </label>
          <div hidden><label>Site web<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          <div className={styles.requestActions}>
            <button type="submit" className={styles.button} disabled={status === 'sending'}>
              {status === 'sending' ? 'Envoi en cours…' : 'Envoyer ma demande'} <ArrowRight size={17} aria-hidden="true" />
            </button>
            <small>Vos coordonnées servent à répondre à cette demande.</small>
          </div>
          {status === 'error' && <p className={styles.requestError} role="alert">{error} Vous pouvez aussi écrire à <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>}
        </form>
      )}
    </section>
  )
}
