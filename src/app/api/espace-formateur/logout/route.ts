import { NextResponse } from 'next/server'
import { SESSION_COOKIE_NAME } from '../../../(girauform)/espace-formateur-ndrc/auth'

export const runtime = 'nodejs'

function clearAndRedirect(request: Request) {
  const url = new URL(request.url)
  const response = NextResponse.redirect(new URL('/espace-formateur-ndrc', url.origin))
  response.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: '',
    httpOnly: true,
    secure: Boolean(process.env.VERCEL) || url.protocol === 'https:',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  })
  response.headers.set('Cache-Control', 'private, no-store')
  return response
}

export async function POST(request: Request) {
  return clearAndRedirect(request)
}

export async function GET(request: Request) {
  return clearAndRedirect(request)
}
