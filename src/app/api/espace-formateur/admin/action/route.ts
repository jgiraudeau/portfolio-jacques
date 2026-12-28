import {
  getAdminSession,
  sendFormateurAccessEmail,
} from '../../../../(girauform)/espace-formateur-ndrc/auth'
import {
  getFormateurById,
  markFormateurApproved,
  setFormateurStatus,
  updateFormateurLimitsAndNotes,
} from '../../../../(girauform)/espace-formateur-ndrc/db'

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

  const admin = await getAdminSession()
  if (!admin) {
    return Response.json({ error: 'Session administrateur requise.' }, { status: 401 })
  }

  const body = (await request.json().catch(() => null)) as {
    id?: string
    action?: string
    notes?: string
  } | null

  const id = typeof body?.id === 'string' ? body.id.trim() : ''
  const action = typeof body?.action === 'string' ? body.action.trim() : ''
  if (!id || !action) {
    return Response.json({ error: 'Paramètres manquants.' }, { status: 400 })
  }

  const row = await getFormateurById(id).catch(() => null)
  if (!row) {
    return Response.json({ error: 'Formateur introuvable.' }, { status: 404 })
  }

  try {
    if (action === 'approve' || action === 'resend') {
      await sendFormateurAccessEmail(
        { name: row.name, email: row.email, organization: row.organization },
        origin.origin,
      )
      if (action === 'approve') {
        await markFormateurApproved({
          name: row.name,
          email: row.email,
          organization: row.organization,
          years: row.years,
          wantsDocx: row.wants_docx,
        })
      }
      return Response.json({ ok: true, message: `Lien d’accès envoyé à ${row.email}.` })
    }

    if (action === 'revoke') {
      await setFormateurStatus(row.id, 'revoked')
      return Response.json({ ok: true, message: `Accès révoqué pour ${row.name}.` })
    }

    if (action === 'reactivate') {
      await setFormateurStatus(row.id, 'active')
      return Response.json({ ok: true, message: `Accès réactivé pour ${row.name}.` })
    }

    if (action === 'add_devices') {
      const nextLimit = Math.min(20, row.max_devices + 2)
      await updateFormateurLimitsAndNotes(row.id, { max_devices: nextLimit })
      return Response.json({ ok: true, message: `Plafond porté à ${nextLimit} appareils.` })
    }

    if (action === 'save_notes') {
      const notes = typeof body?.notes === 'string' ? body.notes : ''
      await updateFormateurLimitsAndNotes(row.id, { notes })
      return Response.json({ ok: true, message: 'Note enregistrée.' })
    }

    return Response.json({ error: 'Action inconnue.' }, { status: 400 })
  } catch (err) {
    console.error('Action console admin échouée', err instanceof Error ? err.message : '')
    return Response.json({ error: 'Impossible d’exécuter cette action pour le moment.' }, { status: 500 })
  }
}
