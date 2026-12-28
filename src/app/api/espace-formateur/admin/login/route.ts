import { isAllowedAdminEmail, sendAdminMagicLinkEmail } from '../../../../(girauform)/espace-formateur-ndrc/auth'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  const origin = URL.parse(request.headers.get('origin') ?? '')
  if (
    !origin ||
    origin.host !== request.headers.get('host') ||
    (process.env.VERCEL && origin.protocol !== 'https:')
  ) {
    return Response.json({ error: 'Origine non autorisée.' }, { status: 403 })
  }

  const formData = await request.formData().catch(() => null)
  const email = typeof formData?.get('email') === 'string' ? String(formData.get('email')).trim().toLowerCase() : ''

  if (!email) {
    return Response.json({ error: 'Indiquez votre adresse e-mail administrateur.' }, { status: 400 })
  }

  // Réponse neutre si l'adresse n'est pas autorisée (évite l'énumération d'e-mails admin)
  if (!isAllowedAdminEmail(email)) {
    return Response.json({ sent: true })
  }

  try {
    await sendAdminMagicLinkEmail(email, origin.origin)
    return Response.json({ sent: true })
  } catch (reason) {
    const code = reason && typeof reason === 'object' && 'code' in reason ? String(reason.code) : 'unavailable'
    console.error('Échec d’envoi du lien admin', code)
    return Response.json({ error: 'Envoi SMTP momentanément indisponible.' }, { status: 503 })
  }
}
