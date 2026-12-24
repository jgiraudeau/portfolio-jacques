import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/private/', '/espace-formateur-ndrc/', '/api/espace-formateur/'],
      },
      {
        userAgent: ['GPTBot', 'ChatGPT-User', 'Claude-Web', 'ClaudeBot', 'Google-Extended'],
        allow: '/',
        disallow: ['/private/', '/espace-formateur-ndrc/', '/api/espace-formateur/'],
      },
    ],
    sitemap: 'https://www.jacquesgiraudeau.com/sitemap.xml',
  }
}
