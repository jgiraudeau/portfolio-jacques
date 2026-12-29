import { sendFormateurAccessEmail, verifyApproveToken } from '../../../(girauform)/espace-formateur-ndrc/auth'
import { markFormateurApproved } from '../../../(girauform)/espace-formateur-ndrc/db'

export const runtime = 'nodejs'

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function renderHtmlPage(title: string, body: string, status = 200): Response {
  const html = `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="noindex,nofollow,noarchive">
  <title>${escapeHtml(title)} — GirauForm</title>
  <style>
    body{margin:0;padding:2rem 1rem;background:#f5f8f3;color:#132b33;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;line-height:1.55}
    .card{max-width:620px;margin:2rem auto;background:#fff;border:1px solid #b9d1c9;border-top:4px solid #005a51;border-radius:10px;padding:1.75rem}
    h1{margin:0 0 .75rem;font-family:Georgia,serif;font-weight:400;font-size:1.7rem;color:#132b33}
    dl{display:grid;grid-template-columns:max-content 1fr;gap:.45rem 1rem;margin:1.25rem 0;padding:1rem;background:#f5f8f3;border-radius:8px;border:1px solid #dce9e3}
    dt{font-weight:700;color:#38525a}dd{margin:0;word-break:break-word}
    button{display:inline-flex;align-items:center;gap:.5rem;padding:.7rem 1.2rem;border:0;border-radius:7px;background:#005a51;color:#fff;font:inherit;font-weight:700;cursor:pointer}
    button:hover{background:#00463f}
    .note{color:#38525a;font-size:.9rem;margin-top:1rem}
    .code{display:block;margin-top:.75rem;padding:.75rem;background:#f5f8f3;border:1px solid #b9d1c9;border-radius:6px;font-size:.82rem;word-break:break-all}
    a{color:#005a51;font-weight:600}
  </style>
</head>
<body><main class="card">${body}</main></body>
</html>`
  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
      'Cache-Control': 'private, no-store',
    },
  })
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  const token = url.searchParams.get('token')
  const payload = verifyApproveToken(token)

  if (!payload || !token) {
    return renderHtmlPage(
      'Lien expiré ou invalide',
      `<h1>Lien de validation invalide ou expiré</h1>
       <p>Ce lien d’approbation n’est plus valide (durée maximale 14 jours) ou l’adresse a été révoquée.</p>
       <p><a href="/espace-formateur-ndrc">Retour à l’Espace Formateur →</a></p>`,
      400,
    )
  }

  return renderHtmlPage(
    'Valider un accès Formateur',
    `<h1>Valider cet accès Formateur ?</h1>
     <p>Vérifiez que l’adresse ci-dessous correspond bien à un enseignant ou formateur BTS NDRC avant de lui envoyer son lien nominatif :</p>
     <dl>
       <dt>Nom</dt><dd>${escapeHtml(payload.name)}</dd>
       <dt>E-mail</dt><dd>${escapeHtml(payload.email)}</dd>
       <dt>Établissement</dt><dd>${escapeHtml(payload.organization)}</dd>
       <dt>Années</dt><dd>${escapeHtml(payload.years)}</dd>
       <dt>Pack Word / démo</dt><dd>${payload.wantsDocx ? 'Intéressé' : 'Non précisé'}</dd>
     </dl>
     <form method="post" action="/api/espace-formateur/approve">
       <input type="hidden" name="token" value="${escapeHtml(token)}">
       <button type="submit">Confirmer et envoyer l’accès par e-mail →</button>
     </form>
     <p class="note">Cette étape de confirmation empêche les antivirus et scanners de liens de valider automatiquement une demande.</p>`,
  )
}

export async function POST(request: Request) {
  const formData = await request.formData().catch(() => null)
  const token = formData?.get('token')
  const payload = verifyApproveToken(typeof token === 'string' ? token : null)

  if (!payload) {
    return renderHtmlPage(
      'Validation impossible',
      `<h1>Lien de validation invalide ou expiré</h1>
       <p>Impossible d’envoyer l’accès avec ce jeton.</p>`,
      400,
    )
  }

  const origin = new URL(request.url).origin
  try {
    const { accessUrl } = await sendFormateurAccessEmail(
      { name: payload.name, email: payload.email, organization: payload.organization },
      origin,
    )
    await markFormateurApproved({
      name: payload.name,
      email: payload.email,
      organization: payload.organization,
      years: payload.years,
      wantsDocx: payload.wantsDocx,
    }).catch((err) => {
      console.error('Mise à jour Supabase approbation échouée', err instanceof Error ? err.message : '')
    })
    return renderHtmlPage(
      'Accès Formateur envoyé',
      `<h1>Accès d’essai envoyé à ${escapeHtml(payload.name)}</h1>
       <p>Un e-mail contenant son lien nominatif (essai gratuit 15 jours) vient d’être envoyé à <strong>${escapeHtml(payload.email)}</strong>.</p>
       <p class="note">Lien personnel généré (si vous souhaitez aussi le transmettre manuellement) :</p>
       <code class="code">${escapeHtml(accessUrl)}</code>
       <p class="note"><a href="/espace-formateur-ndrc">Aller sur l’Espace Formateur →</a></p>`,
    )
  } catch (reason) {
    const code = reason && typeof reason === 'object' && 'code' in reason ? String(reason.code) : 'unavailable'
    console.error('Échec d’envoi de l’e-mail d’accès Formateur', code)
    return renderHtmlPage(
      'Erreur d’envoi',
      `<h1>Échec de l’envoi SMTP</h1>
       <p>L’e-mail n’a pas pu être envoyé à ${escapeHtml(payload.email)}. Réessayez dans quelques instants.</p>`,
      503,
    )
  }
}
