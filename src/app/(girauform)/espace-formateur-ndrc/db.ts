import { createHmac } from 'node:crypto'

export type FormateurStatus = 'pending' | 'active' | 'revoked'

export type FormateurEventType =
  | 'request'
  | 'approved'
  | 'session_open'
  | 'livret_view'
  | 'device_blocked'
  | 'revoked'
  | 'reactivated'

export type FormateurRow = {
  id: string
  email: string
  name: string
  organization: string
  years: string
  wants_docx: boolean
  message: string
  status: FormateurStatus
  max_devices: number
  requested_at: string
  approved_at: string | null
  revoked_at: string | null
  last_seen_at: string | null
  notes: string
}

export type FormateurEventRow = {
  id: number
  formateur_id: string | null
  email: string
  event_type: FormateurEventType
  livret_slug: string | null
  device_hash: string | null
  device_label: string | null
  location_label: string | null
  created_at: string
}

export type RequestContextMeta = {
  deviceHash: string
  deviceLabel: string
  locationLabel: string
}

export type FormateurWithStats = FormateurRow & {
  totalViews: number
  viewsByLivret: Record<string, number>
  distinctDevices30d: number
  distinctDevices7d: number
  blockedAttempts30d: number
  recentLocations: string[]
  recentDevices: string[]
}

function getSupabaseConfig(): { url: string; key: string } | null {
  const url = (process.env.FORMATEUR_SUPABASE_URL || '').trim().replace(/\/$/, '')
  const key = (process.env.FORMATEUR_SUPABASE_SERVICE_ROLE_KEY || '').trim()
  if (!url || !key) return null
  return { url, key }
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseConfig() !== null
}

async function sbFetch<T>(
  path: string,
  options: { method?: string; body?: unknown; prefer?: string; range?: string } = {},
): Promise<T> {
  const cfg = getSupabaseConfig()
  if (!cfg) throw new Error('Supabase Formateurs non configuré')
  const headers: Record<string, string> = {
    apikey: cfg.key,
    Authorization: `Bearer ${cfg.key}`,
    Accept: 'application/json',
  }
  if (options.body !== undefined) headers['Content-Type'] = 'application/json'
  if (options.prefer) headers.Prefer = options.prefer
  if (options.range) headers.Range = options.range

  const response = await fetch(`${cfg.url}/rest/v1/${path}`, {
    method: options.method || 'GET',
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    cache: 'no-store',
  })
  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    throw new Error(`Supabase ${response.status}: ${detail.slice(0, 200)}`)
  }
  if (response.status === 204) return undefined as T
  return (await response.json()) as T
}

function parseDeviceLabel(ua: string): string {
  const browser = /Edg\//i.test(ua)
    ? 'Edge'
    : /Chrome\//i.test(ua) && !/Chromium/i.test(ua)
      ? 'Chrome'
      : /Firefox\//i.test(ua)
        ? 'Firefox'
        : /Safari\//i.test(ua)
          ? 'Safari'
          : 'Navigateur'
  const os = /iPhone|iPad|iPod/i.test(ua)
    ? 'iOS'
    : /Android/i.test(ua)
      ? 'Android'
      : /Macintosh|Mac OS X/i.test(ua)
        ? 'macOS'
        : /Windows/i.test(ua)
          ? 'Windows'
          : /Linux/i.test(ua)
            ? 'Linux'
            : 'Appareil'
  return `${browser} · ${os}`
}

function anonymizeIpSubnet(ip: string): string {
  const first = ip.split(',')[0]?.trim() || ''
  if (!first) return 'unknown'
  if (first.includes('.')) {
    const parts = first.split('.')
    return parts.length === 4 ? `${parts[0]}.${parts[1]}.${parts[2]}.0/24` : 'ipv4'
  }
  if (first.includes(':')) {
    return first.split(':').slice(0, 3).join(':') + '::/48'
  }
  return 'other'
}

export function extractRequestMeta(request: Request): RequestContextMeta {
  const ua = request.headers.get('user-agent') || ''
  const lang = (request.headers.get('accept-language') || '').slice(0, 32)
  const rawIp =
    request.headers.get('x-vercel-forwarded-for') ||
    request.headers.get('x-forwarded-for') ||
    request.headers.get('x-real-ip') ||
    ''
  const subnet = anonymizeIpSubnet(rawIp)
  const salt = process.env.FORMATEUR_SESSION_SECRET || process.env.PORTFOLIO_INTAKE_SECRET || 'girauform-device-salt'
  const deviceHash = createHmac('sha256', salt)
    .update(`device:${ua.slice(0, 200)}|${lang}|${subnet}`)
    .digest('hex')
    .slice(0, 16)

  const rawCity = request.headers.get('x-vercel-ip-city') || ''
  let city = ''
  if (rawCity) {
    try {
      city = decodeURIComponent(rawCity)
    } catch {
      city = rawCity
    }
  }
  const country = request.headers.get('x-vercel-ip-country') || ''
  const locationLabel = city && country ? `${city}, ${country}` : country || 'Local / inconnu'

  return {
    deviceHash,
    deviceLabel: parseDeviceLabel(ua),
    locationLabel,
  }
}

export async function getFormateurByEmail(email: string): Promise<FormateurRow | null> {
  if (!isSupabaseConfigured()) return null
  const normalized = email.trim().toLowerCase()
  const rows = await sbFetch<FormateurRow[]>(
    `livrets_formateurs?email=eq.${encodeURIComponent(normalized)}&limit=1`,
  )
  return rows[0] ?? null
}

export async function getFormateurById(id: string): Promise<FormateurRow | null> {
  if (!isSupabaseConfigured()) return null
  const rows = await sbFetch<FormateurRow[]>(
    `livrets_formateurs?id=eq.${encodeURIComponent(id)}&limit=1`,
  )
  return rows[0] ?? null
}

async function logEvent(event: {
  formateur_id: string | null
  email: string
  event_type: FormateurEventType
  livret_slug?: string | null
  meta?: RequestContextMeta
}): Promise<void> {
  if (!isSupabaseConfigured()) return
  await sbFetch('livrets_events', {
    method: 'POST',
    prefer: 'return=minimal',
    body: {
      formateur_id: event.formateur_id,
      email: event.email.trim().toLowerCase(),
      event_type: event.event_type,
      livret_slug: event.livret_slug ?? null,
      device_hash: event.meta?.deviceHash ?? null,
      device_label: event.meta?.deviceLabel ?? null,
      location_label: event.meta?.locationLabel ?? null,
    },
  })
}

export async function recordFormateurRequest(
  input: { name: string; email: string; organization: string; years: string; wantsDocx: boolean; message: string },
  meta?: RequestContextMeta,
): Promise<void> {
  if (!isSupabaseConfigured()) return
  const normalized = input.email.trim().toLowerCase()
  const existing = await getFormateurByEmail(normalized)

  let formateurId: string
  if (existing) {
    const updated = await sbFetch<FormateurRow[]>(
      `livrets_formateurs?id=eq.${encodeURIComponent(existing.id)}`,
      {
        method: 'PATCH',
        prefer: 'return=representation',
        body: {
          name: input.name,
          organization: input.organization,
          years: input.years,
          wants_docx: input.wantsDocx || existing.wants_docx,
          message: input.message || existing.message,
          requested_at: new Date().toISOString(),
        },
      },
    )
    formateurId = updated[0]?.id ?? existing.id
  } else {
    const inserted = await sbFetch<FormateurRow[]>('livrets_formateurs', {
      method: 'POST',
      prefer: 'return=representation',
      body: {
        email: normalized,
        name: input.name,
        organization: input.organization,
        years: input.years,
        wants_docx: input.wantsDocx,
        message: input.message,
        status: 'pending',
      },
    })
    formateurId = inserted[0].id
  }

  await logEvent({ formateur_id: formateurId, email: normalized, event_type: 'request', meta })
}

export async function markFormateurApproved(input: {
  name: string
  email: string
  organization: string
  years?: string
  wantsDocx?: boolean
}): Promise<FormateurRow | null> {
  if (!isSupabaseConfigured()) return null
  const normalized = input.email.trim().toLowerCase()
  const now = new Date().toISOString()
  const existing = await getFormateurByEmail(normalized)

  let row: FormateurRow
  if (existing) {
    const updated = await sbFetch<FormateurRow[]>(
      `livrets_formateurs?id=eq.${encodeURIComponent(existing.id)}`,
      {
        method: 'PATCH',
        prefer: 'return=representation',
        body: {
          name: input.name || existing.name,
          organization: input.organization || existing.organization,
          status: 'active',
          approved_at: existing.approved_at || now,
          revoked_at: null,
        },
      },
    )
    row = updated[0] ?? existing
  } else {
    const inserted = await sbFetch<FormateurRow[]>('livrets_formateurs', {
      method: 'POST',
      prefer: 'return=representation',
      body: {
        email: normalized,
        name: input.name,
        organization: input.organization,
        years: input.years || '1re et 2e année',
        wants_docx: Boolean(input.wantsDocx),
        status: 'active',
        approved_at: now,
      },
    })
    row = inserted[0]
  }

  await logEvent({ formateur_id: row.id, email: normalized, event_type: 'approved' })
  return row
}

export async function checkAndRecordUsage(input: {
  name: string
  email: string
  organization: string
  eventType: 'session_open' | 'livret_view'
  livretSlug?: string
  meta: RequestContextMeta
}): Promise<{ allowed: true } | { allowed: false; reason: 'revoked' | 'device_limit' }> {
  if (!isSupabaseConfigured()) return { allowed: true }

  const normalized = input.email.trim().toLowerCase()
  let row = await getFormateurByEmail(normalized)

  // Auto-enregistre les enseignants déjà approuvés avant la mise en place de Supabase (ex. v1)
  if (!row) {
    const now = new Date().toISOString()
    const inserted = await sbFetch<FormateurRow[]>('livrets_formateurs', {
      method: 'POST',
      prefer: 'return=representation',
      body: {
        email: normalized,
        name: input.name,
        organization: input.organization,
        status: 'active',
        approved_at: now,
        last_seen_at: now,
      },
    })
    row = inserted[0]
  }

  if (row.status === 'revoked') {
    return { allowed: false, reason: 'revoked' }
  }

  const since30d = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
  const recentDeviceEvents = await sbFetch<Array<{ device_hash: string | null }>>(
    `livrets_events?select=device_hash&formateur_id=eq.${encodeURIComponent(row.id)}&event_type=in.(session_open,livret_view)&created_at=gte.${encodeURIComponent(since30d)}&limit=1000`,
  )
  const knownDevices = new Set(
    recentDeviceEvents.map((e) => e.device_hash).filter((h): h is string => Boolean(h)),
  )

  if (!knownDevices.has(input.meta.deviceHash) && knownDevices.size >= row.max_devices) {
    await logEvent({
      formateur_id: row.id,
      email: normalized,
      event_type: 'device_blocked',
      livret_slug: input.livretSlug ?? null,
      meta: input.meta,
    })
    return { allowed: false, reason: 'device_limit' }
  }

  await Promise.all([
    sbFetch(`livrets_formateurs?id=eq.${encodeURIComponent(row.id)}`, {
      method: 'PATCH',
      prefer: 'return=minimal',
      body: { last_seen_at: new Date().toISOString() },
    }),
    logEvent({
      formateur_id: row.id,
      email: normalized,
      event_type: input.eventType,
      livret_slug: input.livretSlug ?? null,
      meta: input.meta,
    }),
  ])

  return { allowed: true }
}

async function fetchAllPaginated<T>(basePath: string, orderBy: string): Promise<T[]> {
  const pageSize = 1000
  const all: T[] = []
  for (let offset = 0; offset < 20_000; offset += pageSize) {
    const sep = basePath.includes('?') ? '&' : '?'
    const batch = await sbFetch<T[]>(`${basePath}${sep}order=${orderBy}`, {
      range: `${offset}-${offset + pageSize - 1}`,
    })
    all.push(...batch)
    if (batch.length < pageSize) break
  }
  return all
}

export async function getAdminConsoleData(): Promise<{
  formateurs: FormateurWithStats[]
  recentEvents: FormateurEventRow[]
  totals: {
    activeCount: number
    pendingCount: number
    revokedCount: number
    views30d: number
    alertsCount: number
  }
}> {
  const since30d = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
  const since7dMs = Date.now() - 7 * 24 * 60 * 60 * 1000

  const [formateurs, events30d, recentEvents] = await Promise.all([
    fetchAllPaginated<FormateurRow>('livrets_formateurs?select=*', 'requested_at.desc'),
    fetchAllPaginated<FormateurEventRow>(
      `livrets_events?select=*&created_at=gte.${encodeURIComponent(since30d)}`,
      'created_at.desc,id.desc',
    ),
    sbFetch<FormateurEventRow[]>('livrets_events?select=*&order=created_at.desc,id.desc&limit=50'),
  ])

  const eventsByEmail = new Map<string, FormateurEventRow[]>()
  for (const ev of events30d) {
    const key = ev.email.toLowerCase()
    const list = eventsByEmail.get(key)
    if (list) list.push(ev)
    else eventsByEmail.set(key, [ev])
  }

  let views30d = 0
  let alertsCount = 0

  const enriched: FormateurWithStats[] = formateurs.map((f) => {
    const evs = eventsByEmail.get(f.email.toLowerCase()) || []
    const viewsByLivret: Record<string, number> = {}
    const devices30d = new Set<string>()
    const devices7d = new Set<string>()
    const locations = new Set<string>()
    const deviceLabels = new Set<string>()
    let totalViews = 0
    let blockedAttempts30d = 0

    for (const ev of evs) {
      if (ev.event_type === 'livret_view') {
        totalViews++
        views30d++
        if (ev.livret_slug) {
          viewsByLivret[ev.livret_slug] = (viewsByLivret[ev.livret_slug] || 0) + 1
        }
      }
      if (ev.event_type === 'device_blocked') {
        blockedAttempts30d++
      }
      if (ev.event_type === 'session_open' || ev.event_type === 'livret_view') {
        if (ev.device_hash) {
          devices30d.add(ev.device_hash)
          if (Date.parse(ev.created_at) >= since7dMs) devices7d.add(ev.device_hash)
        }
        if (ev.location_label && ev.location_label !== 'Local / inconnu') {
          locations.add(ev.location_label)
        }
        if (ev.device_label) deviceLabels.add(ev.device_label)
      }
    }

    if (blockedAttempts30d > 0 || devices7d.size >= f.max_devices) {
      alertsCount++
    }

    return {
      ...f,
      totalViews,
      viewsByLivret,
      distinctDevices30d: devices30d.size,
      distinctDevices7d: devices7d.size,
      blockedAttempts30d,
      recentLocations: Array.from(locations).slice(0, 4),
      recentDevices: Array.from(deviceLabels).slice(0, 4),
    }
  })

  // Tri : demandes en attente d'abord, puis actifs par dernière activité, puis révoqués
  const rank: Record<FormateurStatus, number> = { pending: 0, active: 1, revoked: 2 }
  enriched.sort((a, b) => {
    if (rank[a.status] !== rank[b.status]) return rank[a.status] - rank[b.status]
    const ta = Date.parse(a.last_seen_at || a.requested_at) || 0
    const tb = Date.parse(b.last_seen_at || b.requested_at) || 0
    return tb - ta
  })

  return {
    formateurs: enriched,
    recentEvents,
    totals: {
      activeCount: formateurs.filter((f) => f.status === 'active').length,
      pendingCount: formateurs.filter((f) => f.status === 'pending').length,
      revokedCount: formateurs.filter((f) => f.status === 'revoked').length,
      views30d,
      alertsCount,
    },
  }
}

export async function setFormateurStatus(id: string, status: 'active' | 'revoked'): Promise<FormateurRow | null> {
  const row = await getFormateurById(id)
  if (!row) return null
  const now = new Date().toISOString()
  const updated = await sbFetch<FormateurRow[]>(
    `livrets_formateurs?id=eq.${encodeURIComponent(id)}`,
    {
      method: 'PATCH',
      prefer: 'return=representation',
      body:
        status === 'revoked'
          ? { status: 'revoked', revoked_at: now }
          : { status: 'active', approved_at: row.approved_at || now, revoked_at: null },
    },
  )
  await logEvent({
    formateur_id: id,
    email: row.email,
    event_type: status === 'revoked' ? 'revoked' : 'reactivated',
  })
  return updated[0] ?? row
}

export async function updateFormateurLimitsAndNotes(
  id: string,
  patch: { max_devices?: number; notes?: string },
): Promise<void> {
  const body: Record<string, unknown> = {}
  if (typeof patch.max_devices === 'number') {
    body.max_devices = Math.max(1, Math.min(20, Math.round(patch.max_devices)))
  }
  if (typeof patch.notes === 'string') {
    body.notes = patch.notes.slice(0, 1000)
  }
  if (Object.keys(body).length === 0) return
  await sbFetch(`livrets_formateurs?id=eq.${encodeURIComponent(id)}`, {
    method: 'PATCH',
    prefer: 'return=minimal',
    body,
  })
}
