export const discoveryOptions = [
  'Google', 'Autre moteur de recherche', 'LinkedIn', 'Collègue ou établissement',
  'Assistant IA', 'Blog GirauForm', 'E-mail', 'Autre',
]
const hosts: Record<string, string[]> = {
  Google: ['google.fr','google.com'],
  Bing: ['bing.com'],
  LinkedIn: ['linkedin.com','lnkd.in'],
  ChatGPT: ['chatgpt.com','chat.openai.com'],
  Gemini: ['gemini.google.com'],
  Perplexity: ['perplexity.ai'],
  'Blog GirauForm': ['blog.jacquesgiraudeau.com'],
  'Portfolio GirauForm': ['jacquesgiraudeau.com'],
}

export function referralLabel(referrer: string) {
  if (!referrer) return 'Inconnu'
  try {
    const {protocol, hostname} = new URL(referrer)
    if (!['http:', 'https:'].includes(protocol)) return 'Inconnu'
    const host = hostname.replace(/^www\./, '')
    return Object.entries(hosts).find(([, list]) => list.includes(host))?.[0] ?? 'Autre site'
  } catch {
    return 'Inconnu'
  }
}

export function discoveryFields(values: URLSearchParams) {
  const declared = values.get('discovery') || ''
  const referral = values.get('referral') || ''
  return {
    discovery: discoveryOptions.includes(declared) ? declared : 'Non renseignée',
    referral: [...Object.keys(hosts), 'Autre site'].includes(referral) ? referral : 'Inconnu',
  }
}
