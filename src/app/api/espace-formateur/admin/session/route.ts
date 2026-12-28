import { NextResponse } from 'next/server'
import {
  ADMIN_COOKIE_NAME,
  ADMIN_SESSION_TTL_SECONDS,
  createAdminSessionToken,
  verifyAdminLinkToken,
} from '../../../../(girauform)/espace-formateur-ndrc/auth'

export const runtime = 'nodejs'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const token = url.searchParams.get('token')
  const payload = verifyAdminLinkToken(token)

  if (!payload) {
    return NextResponse.redirect(new URL('/espace-formateur-ndrc/admin?erreur=lien-invalide', url.origin))
  }

  const sessionToken = createAdminSessionToken(payload.email)
  const response = NextResponse.redirect(new URL('/espace-formateur-ndrc/admin', url.origin))
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: sessionToken,
    httpOnly: true,
    secure: Boolean(process.env.VERCEL) || url.protocol === 'https:',
    sameSite: 'lax',
    path: '/',
    maxAge: ADMIN_SESSION_TTL_SECONDS,
  })
  response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive')
  response.headers.set('Cache-Control', 'private, no-store')
  return response
}
