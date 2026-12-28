import { readFormateurRequest, sendFormateurRequestEmail } from '../../../(girauform)/espace-formateur-ndrc/auth'
import { extractRequestMeta, recordFormateurRequest } from '../../../(girauform)/espace-formateur-ndrc/db'

export const runtime = 'nodejs'

const maxBytes = 48_000
const windowMs = 10 * 60 * 1000
const submissions = new Map<string, { expiresAt: number; count: number }>()

function isRateLimited(request: Request) {
  const ip = process.env.VERCEL ? request.headers.get('x-vercel-forwarded-for') : null
  if (!ip) return false
  const now = Date.now()
  for (const [key, value] of submissions) {
    if (value.expiresAt <= now) submissions.delete(key)
  }
  const current = submissions.get(ip)
  if (current) return ++current.count > 6
  if (submissions.size >= 1000) return true
  submissions.set(ip, { expiresAt: now + windowMs, count: 1 })
  return false
}

async function readBody(request: Request) {
  const reader = request.body?.getReader()
  if (!reader) return null
  const decoder = new TextDecoder()
  let bytes = 0
  let text = ''
  try {
    while (true) {
      const { value, done } = await reader.read()
      if (done) return new URLSearchParams(text + decoder.decode())
      bytes += value.byteLength
      if (bytes > maxBytes) {
        await reader.cancel()
        return null
      }
      text += decoder.decode(value, { stream: true })
    }
  } finally {
    reader.releaseLock()
  }
}

export async function POST(request: Request) {
  const origin = URL.parse(request.headers.get('origin') ?? '')
  if (
    !origin ||
    origin.host !== request.headers.get('host') ||
    (process.env.VERCEL && origin.protocol !== 'https:') ||
    !request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded')
  ) {
    return Response.json({ error: 'Cette demande doit être envoyée depuis le formulaire.' }, { status: 403 })
  }

  const values = await readBody(request).catch(() => null)
  if (!values) {
    return Response.json({ error: 'La demande est trop longue ou a été interrompue.' }, { status: 400 })
  }
  if (values.get('website')) {
    return Response.json({ sent: true })
  }

  const input = readFormateurRequest(values)
  if (!input) {
    return Response.json(
      { error: 'Vérifiez vos coordonnées, votre adresse e-mail professionnelle et les années enseignées.' },
      { status: 400 },
    )
  }
  if (isRateLimited(request)) {
    return Response.json({ error: 'Trop de tentatives. Réessayez dans quelques minutes.' }, { status: 429 })
  }

  try {
    const meta = extractRequestMeta(request)
    await Promise.all([
      sendFormateurRequestEmail(input, origin.origin),
      recordFormateurRequest(input, meta).catch((err) => {
        console.error('Journalisation Supabase demande Formateur échouée', err instanceof Error ? err.message : '')
      }),
    ])
    return Response.json({ sent: true })
  } catch (reason) {
    const code = reason && typeof reason === 'object' && 'code' in reason ? String(reason.code) : 'unavailable'
    console.error('Échec de l’envoi de la demande Formateur', code)
    return Response.json({ error: 'Le formulaire est momentanément indisponible.' }, { status: 503 })
  }
}
