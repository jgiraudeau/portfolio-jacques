import { NextResponse } from 'next/server'
import {
  createSessionToken,
  SESSION_COOKIE_NAME,
  SESSION_TTL_SECONDS,
  verifyAccessToken,
} from '../../../(girauform)/espace-formateur-ndrc/auth'
import { checkAndRecordUsage, extractRequestMeta } from '../../../(girauform)/espace-formateur-ndrc/db'

export const runtime = 'nodejs'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const token = url.searchParams.get('token')
  const payload = verifyAccessToken(token)

  if (!payload) {
    return NextResponse.redirect(new URL('/espace-formateur-ndrc?erreur=lien-invalide', url.origin))
  }

  try {
    const check = await checkAndRecordUsage({
      name: payload.name,
      email: payload.email,
      organization: payload.organization,
      eventType: 'session_open',
      meta: extractRequestMeta(request),
    })
    if (!check.allowed) {
      const code = check.reason === 'device_limit' ? 'limite-appareils' : 'acces-revoque'
      return NextResponse.redirect(new URL(`/espace-formateur-ndrc?erreur=${code}`, url.origin))
    }
  } catch (err) {
    console.error('Suivi Supabase session_open indisponible', err instanceof Error ? err.message : '')
  }

  const sessionToken = createSessionToken({
    name: payload.name,
    email: payload.email,
    organization: payload.organization,
  })

  const response = NextResponse.redirect(new URL('/espace-formateur-ndrc', url.origin))
  response.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: sessionToken,
    httpOnly: true,
    secure: Boolean(process.env.VERCEL) || url.protocol === 'https:',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  })
  response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive')
  response.headers.set('Cache-Control', 'private, no-store')
  return response
}
