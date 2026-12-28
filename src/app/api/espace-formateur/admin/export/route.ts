import { getAdminSession } from '../../../../(girauform)/espace-formateur-ndrc/auth'
import { getAdminConsoleData, isSupabaseConfigured } from '../../../../(girauform)/espace-formateur-ndrc/db'

export const runtime = 'nodejs'

function csvCell(value: string | number | boolean | null | undefined): string {
  const raw = value === null || value === undefined ? '' : String(value)
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw
  return `"${safe.replaceAll('"', '""')}"`
}

export async function GET() {
  const admin = await getAdminSession()
  if (!admin) {
    return new Response('Session administrateur requise.', { status: 401 })
  }
  if (!isSupabaseConfigured()) {
    return new Response('Supabase non configuré.', { status: 503 })
  }

  const { formateurs } = await getAdminConsoleData()
  const header = [
    'Nom',
    'Email',
    'Etablissement',
    'Annees',
    'Statut',
    'Interet_Docx',
    'Ouvertures_30j',
    'Appareils_30j',
    'Plafond_Appareils',
    'Tentatives_Bloquees_30j',
    'Villes',
    'Derniere_Visite',
    'Notes',
  ].join(';')

  const rows = formateurs.map((f) =>
    [
      csvCell(f.name),
      csvCell(f.email),
      csvCell(f.organization),
      csvCell(f.years),
      csvCell(f.status),
      csvCell(f.wants_docx ? 'Oui' : 'Non'),
      csvCell(f.totalViews),
      csvCell(f.distinctDevices30d),
      csvCell(f.max_devices),
      csvCell(f.blockedAttempts30d),
      csvCell(f.recentLocations.join(' / ')),
      csvCell(f.last_seen_at || ''),
      csvCell(f.notes),
    ].join(';'),
  )

  const csv = `\uFEFF${[header, ...rows].join('\r\n')}\r\n`
  return new Response(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="livrets-ndrc-formateurs.csv"',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
      'Cache-Control': 'private, no-store',
    },
  })
}
