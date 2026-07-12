import { ImageResponse } from 'next/og';

export const alt = 'Prism — Reflecting Beyond Stereotypes';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #fce7f3 0%, #eff6ff 55%, #ede9fe 100%)',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', marginBottom: 40 }}>
          <svg width="260" height="180" viewBox="0 0 260 180">
            <polygon points="0,20 0,160 120,90" fill="rgba(255,255,255,0.95)" />
            <g strokeLinecap="round" fill="none">
              <line x1="130" y1="90" x2="245" y2="30" stroke="#ef4444" strokeWidth="9" />
              <line x1="130" y1="90" x2="250" y2="62" stroke="#f97316" strokeWidth="9" />
              <line x1="130" y1="90" x2="252" y2="94" stroke="#eab308" strokeWidth="9" />
              <line x1="130" y1="90" x2="250" y2="126" stroke="#22c55e" strokeWidth="9" />
              <line x1="130" y1="90" x2="245" y2="158" stroke="#3b82f6" strokeWidth="9" />
            </g>
          </svg>
        </div>

        <div style={{ display: 'flex', fontSize: 108, fontWeight: 800, letterSpacing: -2, color: '#c2410c' }}>PRISM</div>
        <div
          style={{
            display: 'flex',
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#64748b',
            marginTop: 14,
          }}
        >
          Reflecting Beyond Stereotypes
        </div>
      </div>
    ),
    { ...size }
  );
}
