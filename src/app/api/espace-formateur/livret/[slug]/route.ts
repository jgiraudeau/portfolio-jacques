import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { NextResponse } from 'next/server'
import { getFormateurSession, SESSION_COOKIE_NAME } from '../../../../(girauform)/espace-formateur-ndrc/auth'
import { checkAndRecordUsage, extractRequestMeta } from '../../../../(girauform)/espace-formateur-ndrc/db'
import { findLivretBySlug } from '../../../../(girauform)/espace-formateur-ndrc/livrets'

export const runtime = 'nodejs'

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

export async function GET(request: Request, context: { params: Promise<{ slug: string }> }) {
  const url = new URL(request.url)
  const session = await getFormateurSession()
  if (!session) {
    return NextResponse.redirect(new URL('/espace-formateur-ndrc?erreur=session-requise', url.origin))
  }

  const { slug } = await context.params
  const livret = findLivretBySlug(slug)
  if (!livret) {
    return new Response('Livret introuvable.', { status: 404 })
  }

  try {
    const check = await checkAndRecordUsage({
      name: session.name,
      email: session.email,
      organization: session.organization,
      eventType: 'livret_view',
      livretSlug: livret.slug,
      meta: extractRequestMeta(request),
    })
    if (!check.allowed) {
      const code = check.reason === 'device_limit' ? 'limite-appareils' : 'acces-revoque'
      const redirect = NextResponse.redirect(new URL(`/espace-formateur-ndrc?erreur=${code}`, url.origin))
      if (check.reason === 'revoked') {
        redirect.cookies.set({ name: SESSION_COOKIE_NAME, value: '', path: '/', maxAge: 0 })
      }
      return redirect
    }
  } catch (err) {
    console.error('Suivi Supabase livret_view indisponible', err instanceof Error ? err.message : '')
  }

  const filePath = path.join(process.cwd(), 'src', 'private', 'livrets-ndrc', livret.filename)
  let rawHtml: string
  try {
    rawHtml = await readFile(filePath, 'utf8')
  } catch {
    return new Response('Livret momentanément indisponible.', { status: 500 })
  }

  const safeName = escapeHtml(session.name)
  const safeEmail = escapeHtml(session.email)
  const safeOrg = escapeHtml(session.organization)

  const injectedHead = `<meta name="robots" content="noindex,nofollow,noarchive">
<style>
.gf-bar{position:sticky;top:0;z-index:1100;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.5rem 1rem;padding:.55rem clamp(1rem,4vw,3rem);background:#143b36;color:#f5f8f3;font-size:.86rem;border-bottom:2px solid #005a51}
.gf-bar a{color:#f5f8f3;text-decoration:none;font-weight:700}
.gf-bar a:hover{text-decoration:underline}
.gf-bar-id{color:#c6ddd1;font-size:.82rem}
.gf-bar-id strong{color:#fff}
.gf-bar form{margin:0}
.gf-bar button{background:transparent;color:#f5f8f3;border:1px solid #64877d;border-radius:6px;padding:.25rem .65rem;font-size:.8rem;cursor:pointer}
.gf-bar button:hover{background:#005a51;border-color:#c6ddd1}
.gf-print-wm{display:none}
@media print{.gf-bar{display:none}.gf-print-wm{display:block;font-size:8.5pt;color:#5b6475;border-bottom:1px solid #dde3ec;padding-bottom:4pt;margin-bottom:10pt}}
</style>`

  const backHref = session.source === 'cap-nego' ? 'https://cap-nego.vercel.app/console/livrets' : '/espace-formateur-ndrc'
  const backLabel = session.source === 'cap-nego' ? '← Retour à la console Cap Négo' : '← Retour aux 6 livrets Formateur'

  const injectedBar = `<div class="gf-bar" role="region" aria-label="Navigation Espace Formateur">
  <a href="${backHref}">${backLabel}</a>
  <div class="gf-bar-id">Édition Formateur · Accès nominatif : <strong>${safeName}</strong> (${safeOrg} · ${safeEmail}) — Usage classe uniquement</div>
  <form method="post" action="/api/espace-formateur/logout"><button type="submit">Déconnexion</button></form>
</div>
<div class="gf-print-wm">Édition Formateur BTS NDRC (J. Giraudeau 2026) — Accès nominatif : ${safeName} · ${safeOrg} (${safeEmail}) — Ne pas diffuser aux étudiants</div>`

  const enhancedHtml = rawHtml
    .replace('</head>', `${injectedHead}</head>`)
    .replace(/(<body[^>]*>)/i, `$1${injectedBar}`)

  return new Response(enhancedHtml, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
      'Cache-Control': 'private, no-store, max-age=0',
      'Referrer-Policy': 'no-referrer',
    },
  })
}
