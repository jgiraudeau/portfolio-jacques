'use client'

import { useId, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { contactEmail } from '../contact'
import { discoveryOptions, referralLabel } from './discovery'
import styles from '../girauform.module.css'

const yearsOptions = ['1re et 2e année', '1re année', '2e année'] as const

export default function RequestAccessForm() {
  const titleId = useId()
  const yearsId = useId()
  const sending = useRef(false)
  const requestId = useRef<string | null>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')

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
    body.set('referral', referralLabel(document.referrer))

    try {
      const response = await fetch(form.action, { method: 'POST', body })
      if (!response.ok) {
        const result = await response.json().catch(() => null)
        throw new Error(result?.error || 'L’envoi est momentanément indisponible. Réessayez dans quelques instants.')
      }
      form.reset()
      setStatus('sent')
    } catch (reason) {
      setError(
        reason instanceof TypeError
          ? 'La connexion a été interrompue. Vérifiez votre accès à Internet et réessayez.'
          : reason instanceof Error
            ? reason.message
            : 'L’envoi a échoué. Réessayez dans quelques instants.',
      )
      setStatus('error')
    } finally {
      sending.current = false
    }
  }

  return (
    <section className={styles.requestPanel} id="demande-acces" aria-labelledby={titleId}>
      <h2 id={titleId}>Demander l’essai gratuit 15 jours</h2>
      {status === 'sent' ? (
        <div className={styles.requestSuccess} role="status">
          <Check size={23} aria-hidden="true" />
          <div>
            <strong>Votre demande d’essai a bien été envoyée.</strong>
            <p>
              Après vérification de votre adresse professionnelle, vous recevrez par e-mail votre accès nominatif
              de 15 jours aux 6 livrets professeurs corrigés et aux modalités d’essai Cap Négo (aucun achat
              automatique).
            </p>
          </div>
        </div>
      ) : (
        <form
          action="/api/espace-formateur/demande"
          method="post"
          onSubmit={submit}
          aria-busy={status === 'sending'}
          className={styles.requestForm}
        >
          <div className={styles.requestFields}>
            <label>
              Prénom et nom
              <input name="name" autoComplete="name" required maxLength={100} />
            </label>
            <label>
              E-mail professionnel
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                placeholder="prenom.nom@ac-... ou @cfa..."
              />
            </label>
            <label>
              Établissement ou CFA
              <input name="organization" autoComplete="organization" required maxLength={180} />
            </label>
            <div className={styles.requestField}>
              <label htmlFor={yearsId}>Années enseignées</label>
              <select id={yearsId} name="years" defaultValue="1re et 2e année">
                {yearsOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>

          <label className={styles.requestField}>
            Comment avez-vous découvert nos ressources ? (facultatif)
            <select name="discovery" defaultValue="">
              <option value="">Je préfère ne pas répondre</option>
              {discoveryOptions.map(option => <option key={option}>{option}</option>)}
            </select>
          </label>
          <small>
            Pour comprendre comment vous nous trouvez, GirauForm conserve avec votre demande
            votre réponse éventuelle et, si disponible, la catégorie du site d’origine.
          </small>

          <label>
            Précision (optionnel)
            <textarea
              name="message"
              rows={2}
              maxLength={2000}
              placeholder="Ex. Pour mes groupes BTS NDRC, ou accès souhaité pour l’équipe pédagogique."
            />
          </label>

          <label className={styles.checkboxField}>
            <input type="checkbox" name="wantsDocx" value="true" />
            <span>
              Je souhaite aussi activer l’essai Cap Négo (10 entretiens IA partagés) ou recevoir les conditions du
              forfait de lancement 3 mois par classe.
            </span>
          </label>

          <div hidden>
            <label>
              Site web
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <div className={styles.requestActions}>
            <button type="submit" className={styles.button} disabled={status === 'sending'}>
              {status === 'sending' ? 'Envoi en cours…' : 'Demander l’essai 15 jours'}{' '}
              <ArrowRight size={17} aria-hidden="true" />
            </button>
            <small>Essai sans engagement réservé aux enseignants et formateurs vérifiés.</small>
          </div>

          <p className={styles.alreadyAccessNote}>
            Déjà inscrit ? Ouvrez simplement le lien personnel reçu par e-mail pour accéder directement aux livrets.
          </p>

          {status === 'error' && (
            <p className={styles.requestError} role="alert">
              {error} Vous pouvez aussi écrire à <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
            </p>
          )}
        </form>
      )}
    </section>
  )
}
