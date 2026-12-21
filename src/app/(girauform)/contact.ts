import { portfolioData } from '../data'

export const contactEmail = portfolioData.personalInfo.email

export function contactLink(subject: string, context: string) {
  const body = `Bonjour Jacques,\r\n\r\nÉtablissement :\r\nE-mail professionnel :\r\n${context}\r\n\r\nMerci,`

  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
