import { discoveryFields } from './discovery'
import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'
import nodemailer from 'nodemailer'
import { contactEmail } from '../contact'

export const SESSION_COOKIE_NAME = 'girauform_formateur'
export const ADMIN_COOKIE_NAME = 'girauform_admin'
export const YEARS_OPTIONS = ['1re année', '2e année', '1re et 2e année'] as const

type TokenPurpose = 'approve' | 'access' | 'session' | 'admin_link' | 'admin_session'

export type ApprovePayload = {
  p: 'approve'
  name: string
  email: string
  organization: string
  years: string
  wantsDocx: boolean
  exp: number
}

export type AccessPayload = {
  p: 'access'
  name: string
  email: string
  organization: string
  exp: number
}

export type SessionPayload = {
  p: 'session'
  name: string
  email: string
  organization: string
  source?: 'cap-nego'
  exp: number
}

export type AdminPayload = {
  p: 'admin_link' | 'admin_session'
  email: string
  exp: number
}

type SignedPayload = ApprovePayload | AccessPayload | SessionPayload | AdminPayload

const APPROVE_TTL_SECONDS = 14 * 24 * 60 * 60
const ACCESS_TTL_SECONDS = 15 * 24 * 60 * 60
export const SESSION_TTL_SECONDS = 15 * 24 * 60 * 60
const ADMIN_LINK_TTL_SECONDS = 15 * 60
export const ADMIN_SESSION_TTL_SECONDS = 14 * 24 * 60 * 60

function getSigningSecret(): string {
  const secret = process.env.FORMATEUR_SESSION_SECRET || process.env.PORTFOLIO_INTAKE_SECRET || ''
  if (secret.length < 32) {
    throw new Error('Formateur signing secret missing or too short')
  }
  return secret
}

export function isEmailRevoked(email: string): boolean {
  const raw = process.env.FORMATEUR_REVOKED_EMAILS || ''
  if (!raw.trim()) return false
  const normalized = email.trim().toLowerCase()
  return raw
    .split(/[\s,;]+/)
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean)
    .includes(normalized)
}

function signToken(payload: SignedPayload): string {
  const secret = getSigningSecret()
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url')
  const mac = createHmac('sha256', secret).update(`girauform-livrets:${encoded}`).digest('base64url')
  return `${encoded}.${mac}`
}

function verifyToken<T extends SignedPayload>(token: string | undefined | null, expectedPurpose: TokenPurpose): T | null {
  if (!token || typeof token !== 'string' || token.length > 4096) return null
  const parts = token.split('.')
  if (parts.length !== 2) return null
  const [encoded, mac] = parts
  if (!encoded || !mac) return null

  let secret: string
  try {
    secret = getSigningSecret()
  } catch {
    return null
  }

  const expectedMac = createHmac('sha256', secret).update(`girauform-livrets:${encoded}`).digest('base64url')
  const macBuf = Buffer.from(mac, 'utf8')
  const expectedBuf = Buffer.from(expectedMac, 'utf8')
  if (macBuf.length !== expectedBuf.length || !timingSafeEqual(macBuf, expectedBuf)) {
    return null
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as SignedPayload
    if (!parsed || parsed.p !== expectedPurpose) return null
    if (typeof parsed.exp !== 'number' || parsed.exp < Math.floor(Date.now() / 1000)) return null
    if (typeof parsed.email !== 'string' || !parsed.email || isEmailRevoked(parsed.email)) return null
    return parsed as T
  } catch {
    return null
  }
}

export function createApproveToken(input: {
  name: string
  email: string
  organization: string
  years: string
  wantsDocx: boolean
}): string {
  return signToken({
    p: 'approve',
    name: input.name,
    email: input.email.toLowerCase(),
    organization: input.organization,
    years: input.years,
    wantsDocx: input.wantsDocx,
    exp: Math.floor(Date.now() / 1000) + APPROVE_TTL_SECONDS,
  })
}

export function verifyApproveToken(token: string | undefined | null): ApprovePayload | null {
  return verifyToken<ApprovePayload>(token, 'approve')
}

export function createAccessToken(input: { name: string; email: string; organization: string }): string {
  return signToken({
    p: 'access',
    name: input.name,
    email: input.email.toLowerCase(),
    organization: input.organization,
    exp: Math.floor(Date.now() / 1000) + ACCESS_TTL_SECONDS,
  })
}

export function verifyAccessToken(token: string | undefined | null): AccessPayload | null {
  return verifyToken<AccessPayload>(token, 'access')
}

export function createSessionToken(input: {
  name: string
  email: string
  organization: string
  source?: 'cap-nego'
}): string {
  return signToken({
    p: 'session',
    name: input.name,
    email: input.email.toLowerCase(),
    organization: input.organization,
    ...(input.source ? { source: input.source } : {}),
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  })
}

export function verifySessionToken(token: string | undefined | null): SessionPayload | null {
  return verifyToken<SessionPayload>(token, 'session')
}

export async function getFormateurSession(): Promise<SessionPayload | null> {
  const store = await cookies()
  const raw = store.get(SESSION_COOKIE_NAME)?.value
  return verifySessionToken(raw)
}

export function getAllowedAdminEmails(): string[] {
  const raw = process.env.FORMATEUR_ADMIN_EMAILS || `${contactEmail},jacques.giraudeau@gmail.com`
  return raw
    .split(/[\s,;]+/)
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean)
}

export function isAllowedAdminEmail(email: string): boolean {
  return getAllowedAdminEmails().includes(email.trim().toLowerCase())
}

export function createAdminLinkToken(email: string): string {
  return signToken({
    p: 'admin_link',
    email: email.trim().toLowerCase(),
    exp: Math.floor(Date.now() / 1000) + ADMIN_LINK_TTL_SECONDS,
  })
}

export function verifyAdminLinkToken(token: string | undefined | null): AdminPayload | null {
  const payload = verifyToken<AdminPayload>(token, 'admin_link')
  if (!payload || !isAllowedAdminEmail(payload.email)) return null
  return payload
}

export function createAdminSessionToken(email: string): string {
  return signToken({
    p: 'admin_session',
    email: email.trim().toLowerCase(),
    exp: Math.floor(Date.now() / 1000) + ADMIN_SESSION_TTL_SECONDS,
  })
}

export function verifyAdminSessionToken(token: string | undefined | null): AdminPayload | null {
  const payload = verifyToken<AdminPayload>(token, 'admin_session')
  if (!payload || !isAllowedAdminEmail(payload.email)) return null
  return payload
}

export async function getAdminSession(): Promise<AdminPayload | null> {
  const store = await cookies()
  const raw = store.get(ADMIN_COOKIE_NAME)?.value
  return verifyAdminSessionToken(raw)
}

export async function sendAdminMagicLinkEmail(email: string, requestOrigin?: string): Promise<void> {
  const normalized = email.trim().toLowerCase()
  if (!isAllowedAdminEmail(normalized)) {
    throw new Error('Unauthorized admin email')
  }
  const baseUrl = getBaseUrl(requestOrigin)
  const token = createAdminLinkToken(normalized)
  const loginUrl = `${baseUrl}/api/espace-formateur/admin/session?token=${encodeURIComponent(token)}`

  const transport = createSmtpTransport()
  await transport.sendMail({
    from: { name: 'Console GirauForm', address: contactEmail },
    to: normalized,
    subject: 'Connexion Console Formateurs — Livrets BTS NDRC',
    text: [
      'Bonjour Jacques,',
      '',
      'Cliquez sur ce lien pour ouvrir la Console Formateurs (valable 15 minutes) :',
      loginUrl,
      '',
      'Si vous n’êtes pas à l’origine de cette demande, ignorez ce message.',
    ].join('\n'),
    textEncoding: 'base64',
  })
}

export type FormateurRequestInput = ReturnType<typeof discoveryFields> & {
  name: string
  email: string
  organization: string
  years: (typeof YEARS_OPTIONS)[number]
  wantsDocx: boolean
  message: string
  requestId: string
}

export function readFormateurRequest(values: URLSearchParams): FormateurRequestInput | null {
  const name = values.get('name')?.trim() || ''
  const email = values.get('email')?.trim().toLowerCase() || ''
  const organization = values.get('organization')?.trim() || ''
  const years = values.get('years')?.trim() || ''
  const wantsDocx = values.get('wantsDocx') === 'on' || values.get('wantsDocx') === 'true'
  const message = values.get('message')?.replace(/\r\n?/g, '\n').trim() || ''
  const requestId = values.get('requestId') || ''
  const singleLine = /^[^\u0000-\u001f\u007f]+$/

  const validYears = YEARS_OPTIONS.find((option) => option === years)
  if (
    !singleLine.test(name) || name.length < 2 || name.length > 100 ||
    !singleLine.test(organization) || organization.length < 2 || organization.length > 180 ||
    email.length > 254 || !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email) ||
    !validYears ||
    message.length > 2000 || message.includes('\0')
  ) {
    return null
  }

  return {
    name,
    email,
    organization,
    years: validYears,
    ...discoveryFields(values),
    wantsDocx,
    message,
    requestId: /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(requestId) ? requestId : randomUUID(),
  }
}

function getBaseUrl(requestOrigin?: string): string {
  if (process.env.VERCEL) {
    return 'https://www.jacquesgiraudeau.com'
  }
  return requestOrigin || 'http://localhost:3000'
}

function createSmtpTransport() {
  const host = process.env.SMTP_HOST
  const password = process.env.SMTP_PASSWORD
  if (!host || !password) {
    throw new Error('SMTP configuration missing')
  }
  return nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 465),
    secure: true,
    auth: { user: contactEmail, pass: password },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
  })
}

export async function sendFormateurRequestEmail(input: FormateurRequestInput, requestOrigin?: string) {
  const secret = process.env.PORTFOLIO_INTAKE_SECRET || ''
  if (secret.length < 32) throw new Error('PORTFOLIO_INTAKE_SECRET missing')

  const baseUrl = getBaseUrl(requestOrigin)
  const approveToken = createApproveToken({
    name: input.name,
    email: input.email,
    organization: input.organization,
    years: input.years,
    wantsDocx: input.wantsDocx,
  })
  const approveUrl = `${baseUrl}/api/espace-formateur/approve?token=${encodeURIComponent(approveToken)}`

  const subject = 'Accès Formateur Livrets NDRC'
  const messageId = `<${input.requestId}@jacquesgiraudeau.com>`
  const text = [
    'Nouvelle demande d’accès à l’Espace Formateur Livrets BTS NDRC.',
    '',
    `Découverte déclarée : ${input.discovery}`,
    `Site référent : ${input.referral}`,
    `Nom : ${input.name}`,
    `Établissement : ${input.organization}`,
    `E-mail professionnel : ${input.email}`,
    `Années enseignées : ${input.years}`,
    `Intérêt pack Word (.docx) / démo : ${input.wantsDocx ? 'Oui' : 'Non précisé'}`,
    ...(input.message ? ['', 'Précision :', input.message] : []),
    '',
    '---',
    'Validation en 1 clic (lien valable 14 jours) :',
    approveUrl,
    '',
    'Si cette adresse ne correspond pas à un enseignant/formateur, ignorez simplement ce message ou répondez directement à l’expéditeur.',
  ].join('\n')

  const signature = createHmac('sha256', secret)
    .update(JSON.stringify([messageId, subject, input.email, text]))
    .digest('hex')

  const transport = createSmtpTransport()
  const result = await transport.sendMail({
    from: { name: 'Portfolio Jacques Giraudeau', address: contactEmail },
    to: contactEmail,
    replyTo: { name: input.name, address: input.email },
    subject,
    messageId,
    text,
    textEncoding: 'base64',
    headers: { 'X-Girauform-Signature': signature },
  })
  if (!result.accepted.some((address: string) => address.toLowerCase() === contactEmail)) {
    throw new Error('SMTP recipient not accepted')
  }
}

export async function sendFormateurAccessEmail(
  target: { name: string; email: string; organization: string },
  requestOrigin?: string,
): Promise<{ accessUrl: string }> {
  const baseUrl = getBaseUrl(requestOrigin)
  const accessToken = createAccessToken(target)
  const accessUrl = `${baseUrl}/api/espace-formateur/session?token=${encodeURIComponent(accessToken)}`

  const subject = 'Votre essai Formateur (15 jours) — Livrets BTS NDRC & Cap Négo'
  const text = [
    `Bonjour ${target.name},`,
    '',
    'Votre essai gratuit de 15 jours à l’Espace Formateur des Livrets interactifs BTS NDRC (1re et 2e année, Bloc 1 · Épreuve E4, édition 2026) est actif, sans aucun achat automatique.',
    '',
    'Accéder directement aux 6 livrets professeurs avec corrigés interactifs :',
    accessUrl,
    '',
    'Mode d’emploi rapide :',
    '- Conservez cet e-mail : ce lien personnel vous reconnecte sans mot de passe pendant toute la durée de l’essai (15 jours).',
    '- Dans chaque livret, le bouton « Afficher les réponses » (en bas à droite) révèle ou masque instantanément tous les trous et blocs corrigés pour la vidéoprojection.',
    '- Cet accès est strictement nominatif et réservé à un usage pédagogique en classe (les 6 livrets élèves restent définitivement gratuits et libres sur https://www.blog.jacquesgiraudeau.com/livrets-ndrc/).',
    '',
    'Pour associer à cet essai le serious game Cap Négo (10 entretiens IA partagés pour votre groupe pendant 15 jours) ou recevoir les conditions du forfait de lancement 3 mois par classe (avril–juin 2027, 5 entretiens IA par étudiant + livrets professeurs, commande par formulaire et virement), répondez simplement à cet e-mail.',
    '',
    'Bien cordialement,',
    'Jacques Giraudeau',
    'Formateur IA & Numérique · BTS NDRC',
    'https://www.jacquesgiraudeau.com',
  ].join('\n')

  const transport = createSmtpTransport()
  const result = await transport.sendMail({
    from: { name: 'Jacques Giraudeau · GirauForm', address: contactEmail },
    to: { name: target.name, address: target.email },
    replyTo: { name: 'Jacques Giraudeau', address: contactEmail },
    subject,
    text,
    textEncoding: 'base64',
  })

  if (!result.accepted.some((address: string) => address.toLowerCase() === target.email.toLowerCase())) {
    throw new Error('SMTP recipient not accepted')
  }

  return { accessUrl }
}
