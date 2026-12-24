import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { OG_IMAGES, type OgKey } from '@/lib/seo'

/** Gambar pratinjau tautan (1200×630), dibuat saat build dari screenshot produk. */
export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(OG_IMAGES).map((key) => ({ key }))
}

const dataUri = async (path: string) => {
  const type = path.endsWith('.png') ? 'png' : 'jpeg'
  const data = await readFile(join(process.cwd(), 'public', path), 'base64')
  return `data:image/${type};base64,${data}`
}

export async function GET(_request: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params
  const { eyebrow, title, screenshot, screenshotWidth } = OG_IMAGES[key as OgKey]
  const [mark, screen] = await Promise.all([dataUri('sigi-mark.png'), dataUri(screenshot)])

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        background: 'linear-gradient(135deg, #eef8ff 0%, #ffffff 70%)',
        color: '#101014',
      }}
    >
      <div
        style={{
          width: 600,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 56px 0 72px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 34 }}>
          <img src={mark} width={46} height={52} />
          <span style={{ marginLeft: 16 }}>SigiHR</span>
        </div>
        <div style={{ marginTop: 44, fontSize: 24, color: '#2f6fc4', letterSpacing: 2 }}>
          {eyebrow}
        </div>
        <div style={{ marginTop: 16, fontSize: 56, lineHeight: 1.15 }}>{title}</div>
      </div>
      <div
        style={{
          display: 'flex',
          width: 600,
          paddingTop: 90,
          justifyContent: screenshotWidth < 600 ? 'center' : 'flex-start',
          overflow: 'hidden',
        }}
      >
        <img
          src={screen}
          width={screenshotWidth}
          style={{ borderRadius: 20, border: '1px solid #dbe7f3' }}
        />
      </div>
    </div>,
    { width: 1200, height: 630 },
  )
}
