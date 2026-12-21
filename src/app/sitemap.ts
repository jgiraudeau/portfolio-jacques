import { MetadataRoute } from 'next'

// Date à mettre à jour lors d'un changement de contenu réel
const LAST_CONTENT_UPDATE = new Date('2026-12-21')

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://www.jacquesgiraudeau.com',
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...['diagnostic-ia', 'applications-bts-ndrc'].map((path) => ({
      url: `https://www.jacquesgiraudeau.com/${path}`,
      lastModified: LAST_CONTENT_UPDATE,
    })),
  ]
}
