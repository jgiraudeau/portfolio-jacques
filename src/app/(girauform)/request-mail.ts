import { createHmac, randomUUID } from 'node:crypto'
import nodemailer from 'nodemailer'
import { contactEmail, demoApplications } from './contact'

export function readRequest(values: URLSearchParams) {
  const kind = values.get('kind')
  const name = values.get('name')?.trim() || ''
  const email = values.get('email')?.trim().toLowerCase() || ''
  const organization = values.get('organization')?.trim() || ''
  const message = values.get('message')?.replace(/\r\n?/g, '\n').trim() || ''
  const application = values.get('application') || ''
  const requestId = values.get('requestId') || ''
  const singleLine = /^[^\u0000-\u001f\u007f]+$/

  if ((kind !== 'diagnostic' && kind !== 'demo') ||
    !singleLine.test(name) || name.length < 2 || name.length > 100 ||
    !singleLine.test(organization) || organization.length < 2 || organization.length > 180 ||
    email.length > 254 || !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email) ||
    message.length < 10 || message.length > 3000 || message.includes('\0') ||
    (kind === 'demo' && !demoApplications.some(option => option === application))) return null

  return { kind, name, email, organization, message, application, requestId: /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(requestId) ? requestId : randomUUID() }
}

export async function sendRequest(input: NonNullable<ReturnType<typeof readRequest>>) {
  const host = process.env.SMTP_HOST
  const password = process.env.SMTP_PASSWORD
  const secret = process.env.PORTFOLIO_INTAKE_SECRET
  if (!host || !password || !secret || secret.length < 32) throw new Error('SMTP configuration missing')

  const subject = input.kind === 'diagnostic' ? 'Diagnostic IA' :
    input.application === 'Cap Négo' ? 'Démo Cap Négo' : 'Démo BTS NDRC'
  const messageId = `<${input.requestId}@jacquesgiraudeau.com>`
  const text = [
    'Demande reçue depuis le formulaire du portfolio.',
    '',
    `Nom : ${input.name}`,
    `Établissement : ${input.organization}`,
    `E-mail professionnel : ${input.email}`,
    ...(input.kind === 'demo' ? [`Application ou usage à découvrir : ${input.application}`] : []),
    '',
    input.message,
  ].join('\n')
  const signature = createHmac('sha256', secret)
    .update(JSON.stringify([messageId, subject, input.email, text]))
    .digest('hex')

  const transport = nodemailer.createTransport({
    host, port: Number(process.env.SMTP_PORT || 465), secure: true,
    auth: { user: contactEmail, pass: password },
    connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 12000,
  })
  const result = await transport.sendMail({
    from: { name: 'Portfolio Jacques Giraudeau', address: contactEmail },
    to: contactEmail,
    replyTo: { name: input.name, address: input.email },
    subject, messageId, text, textEncoding: 'base64',
    headers: { 'X-Girauform-Signature': signature },
  })
  if (!result.accepted.some((address: string) => address.toLowerCase() === contactEmail)) {
    throw new Error('SMTP recipient not accepted')
  }
}
