'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight, Check, Shield } from 'lucide-react'
import { contactEmail } from '../../contact'
import styles from '../admin.module.css'

export default function AdminLoginForm() {
  const [email, setEmail] = useState(contactEmail)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    setError('')
    const formData = new FormData()
    formData.set('email', email)

    try {
      const response = await fetch('/api/espace-formateur/admin/login', {
        method: 'POST',
        body: formData,
      })
      if (!response.ok) {
        const res = await response.json().catch(() => null)
        throw new Error(res?.error || 'Impossible d’envoyer le lien.')
      }
      setStatus('sent')
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Erreur réseau.')
      setStatus('error')
    }
  }

  return (
    <section className={styles.loginCard} aria-labelledby="admin-login-title">
      <p className={styles.kicker}>
        <Shield size={15} aria-hidden="true" /> Accès réservé au fondateur
      </p>
      <h1 id="admin-login-title">Console Formateurs · Livrets BTS NDRC</h1>
      <p className={styles.subtitle}>
        Recevez un lien de connexion sécurisé (valable 15 minutes) sur votre boîte administrateur pour suivre les
        consultations, contrôler les partages et gérer les accès.
      </p>

      {status === 'sent' ? (
        <div className={styles.successBox} role="status">
          <Check size={20} aria-hidden="true" />
          <div>
            <strong>Lien envoyé.</strong>
            <p>Si cette adresse est autorisée, ouvrez le lien reçu par e-mail pour accéder à la console.</p>
          </div>
        </div>
      ) : (
        <form onSubmit={onSubmit} className={styles.loginForm}>
          <label>
            E-mail administrateur
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </label>
          <button type="submit" className={styles.primaryBtn} disabled={status === 'sending'}>
            {status === 'sending' ? 'Envoi en cours…' : 'Recevoir mon lien Admin'}{' '}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
          {status === 'error' && (
            <p className={styles.errorText} role="alert">
              {error}
            </p>
          )}
        </form>
      )}
    </section>
  )
}
