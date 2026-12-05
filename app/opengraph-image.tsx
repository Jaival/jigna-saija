import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Jigna Saija, architect and interior designer in Ahmedabad';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Hex mirrors of the globals.css palette; Satori can't read CSS variables.
const BG = '#eeedea';
const INK = '#1c1d1f';
const MUTED = '#5e5f62';
const LINE = '#d6d5d1';
const ACCENT = '#7a5c3a';

export default async function Image() {
  const photo = await readFile(
    join(
      process.cwd(),
      'public/images/architecture_projects/avdhesh_bhai_bunglow/avdhesh_bhai_bunglow_1.jpg',
    ),
  );
  const photoSrc = `data:image/jpeg;base64,${photo.toString('base64')}`;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        backgroundColor: BG,
        color: INK,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          width: 600,
          padding: '0 64px',
        }}
      >
        <div style={{ display: 'flex', fontSize: 96, lineHeight: 1.05 }}>
          Jigna Saija
        </div>
        <div
          style={{
            display: 'flex',
            width: 120,
            height: 1,
            backgroundColor: LINE,
            margin: '32px 0',
          }}
        />
        <div
          style={{
            display: 'flex',
            fontSize: 34,
            lineHeight: 1.35,
            color: MUTED,
          }}
        >
          Architect &amp; interior designer, Ahmedabad
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 26,
            marginTop: 40,
            color: ACCENT,
          }}
        >
          jignasaija.vercel.app
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders
            plain HTML; next/image is not supported inside it. */}
      <img
        src={photoSrc}
        alt=""
        width={600}
        height={630}
        style={{ width: 600, height: 630, objectFit: 'cover' }}
      />
    </div>,
    { ...size },
  );
}
