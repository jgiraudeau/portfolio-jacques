import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const alt = 'Jacques Giraudeau – Formateur IA & Numérique à Marseille'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Image de partage (LinkedIn, WhatsApp, X…) générée au build
export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), 'public/images/profile.jpg'))
  const photoSrc = `data:image/jpeg;base64,${photo.toString('base64')}`

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', padding: '70px', background: '#143b36', color: '#f5f8f3', fontFamily: 'sans-serif' }}>
        <img src={photoSrc} width={340} height={340} style={{ borderRadius: '50%', border: '8px solid #b9d1c9', objectFit: 'cover' }} alt="" />
        <div style={{ display: 'flex', flexDirection: 'column', marginLeft: '60px', flex: 1 }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1 }}>Jacques Giraudeau</div>
          <div style={{ fontSize: 40, fontWeight: 700, color: '#e3eee6', marginTop: 20 }}>Formateur IA & Numérique</div>
          <div style={{ fontSize: 28, color: '#c6ddd1', marginTop: 28, lineHeight: 1.4 }}>IA générative • LMS Moodle & Chamilo • Applications pédagogiques</div>
          <div style={{ fontSize: 26, color: '#c6ddd1', marginTop: 28 }}>Marseille • Cassis • jacquesgiraudeau.com</div>
        </div>
      </div>
    ),
    size
  )
}
