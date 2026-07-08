'use client';

import { cn } from '@/lib/utils';

interface NumberPlateProps {
  series: string;
  number: string;
  size?: 'short' | 'long' | 'square';
  color?: 'white' | 'yellow' | 'green' | 'red' | 'black';
  showPin?: boolean;
  rtoCode?: string;
  scale?: number; // visual scale multiplier (default 1)
}

/**
 * Realistic Indian HSRP Number Plate Component
 *
 * Specs based on Indian HSRP standard:
 * - Long plate: ~520mm × 120mm (aspect ~4.33:1)
 * - Square plate: ~200mm × 175mm (aspect ~1.14:1)
 * - IND chromium hologram (Ashok Chakra) — top-left
 * - Blue IND strip with tricolor flag — top-left next to hologram
 * - Hot-stamped embossed text in Charles Wright font
 * - 10-character laser-etched PIN — bottom-left, tiny
 */

/** Ashok Chakra (24-spoke navy wheel on chrome circle) — SVG */
function AshokChakra({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden>
      <defs>
        <radialGradient id="chrome" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="30%" stopColor="#f0f0f0" />
          <stop offset="70%" stopColor="#b8b8b8" />
          <stop offset="100%" stopColor="#808080" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#chrome)" stroke="#5a5a5a" strokeWidth="1" />
      <circle cx="50" cy="50" r="42" fill="none" stroke="#0a3a8a" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="3.5" fill="#0a3a8a" />
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i * 360) / 24;
        const rad = (angle * Math.PI) / 180;
        // Round to fixed precision so server and client render byte-identical
        // coordinates (avoids a floating-point hydration mismatch).
        const x2 = (50 + 40 * Math.cos(rad)).toFixed(3);
        const y2 = (50 + 40 * Math.sin(rad)).toFixed(3);
        return (
          <line
            key={i}
            x1="50"
            y1="50"
            x2={x2}
            y2={y2}
            stroke="#0a3a8a"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

/** Blue IND strip with national tricolor flag */
function IndStrip({ height = 22 }: { height?: number }) {
  const fontSize = Math.round(height * 0.5);
  const flagWidth = height * 0.55;
  const flagHeight = height * 0.45;
  return (
    <div
      className="ind-strip flex items-center"
      style={{
        height: `${height}px`,
        padding: `0 ${height * 0.2}px`,
        gap: `${height * 0.2}px`,
        borderRadius: `${height * 0.15}px`,
      }}
    >
      {/* Tricolor flag */}
      <div
        className="flex flex-col rounded-[1px] overflow-hidden"
        style={{ width: `${flagWidth}px`, height: `${flagHeight}px` }}
      >
        <div className="flex-1 bg-[#ff9933]" />
        <div className="flex-1 bg-white relative">
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: `${flagHeight * 0.18}px`,
              height: `${flagHeight * 0.18}px`,
              backgroundColor: '#0a3a8a',
            }}
          />
        </div>
        <div className="flex-1 bg-[#138808]" />
      </div>
      <span style={{ fontSize: `${fontSize}px`, lineHeight: 1, letterSpacing: '0.06em' }}>IND</span>
    </div>
  );
}

/** Generate realistic 10-char laser-etched PIN */
function generatePin(rtoCode: string, series: string, number: string) {
  const seed = (series + number).split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let rand = '';
  for (let i = 0; i < 5; i++) {
    rand += chars[(seed + i * 17) % chars.length];
  }
  return `${rtoCode.replace('-', '')}${rand}`;
}

export function NumberPlate({
  series,
  number,
  size = 'long',
  color = 'white',
  showPin = true,
  rtoCode = 'KL-47',
  scale = 1,
}: NumberPlateProps) {
  const plateClass =
    color === 'yellow'
      ? 'kl-plate-yellow'
      : color === 'green'
      ? 'kl-plate-green'
      : color === 'red'
      ? 'kl-plate-red'
      : color === 'black'
      ? 'kl-plate-black'
      : 'kl-plate-white';

  const displayNum = (number || '0000').padStart(4, '0');
  const pin = generatePin(rtoCode, series, displayNum);
  const stateCode = rtoCode.split('-')[0];
  const rtoNum = rtoCode.split('-')[1] || '47';

  const isLight = color !== 'green' && color !== 'black';
  const pinColor = isLight ? 'text-black/60' : 'text-white/70';

  // ===================== SQUARE PLATE (two-wheelers, scooters) =====================
  // Real spec: ~200mm × 175mm (ratio 1.14:1)
  if (size === 'short' || size === 'square') {
    const W = 260 * scale;
    const H = 230 * scale;
    return (
      <div
        className={cn('kl-plate relative', plateClass)}
        style={{ width: `${W}px`, height: `${H}px` }}
      >
        {/* Top HSRP marks */}
        <div
          className="absolute z-20 flex items-center gap-2"
          style={{ top: `${10 * scale}px`, left: `${12 * scale}px` }}
        >
          <IndStrip height={22 * scale} />
          <AshokChakra size={24 * scale} />
        </div>

        {/* Main plate text — two lines centered */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center z-10"
          style={{ paddingTop: `${32 * scale}px`, paddingBottom: `${18 * scale}px` }}
        >
          <div
            className="kl-plate-text kl-plate-text-emboss text-center"
            style={{
              fontSize: `${54 * scale}px`,
              lineHeight: 1,
              letterSpacing: '0.04em',
              marginBottom: `${8 * scale}px`,
            }}
          >
            {stateCode} {rtoNum}
          </div>
          <div
            className="kl-plate-text kl-plate-text-emboss text-center whitespace-nowrap"
            style={{
              fontSize: `${62 * scale}px`,
              lineHeight: 1,
              letterSpacing: '0.04em',
            }}
          >
            {series} {displayNum}
          </div>
        </div>

        {/* Laser-etched PIN at bottom-left */}
        {showPin && (
          <div
            className={cn('absolute z-20 font-mono', pinColor)}
            style={{
              bottom: `${6 * scale}px`,
              left: `${12 * scale}px`,
              fontSize: `${8 * scale}px`,
              letterSpacing: '0.1em',
              fontWeight: 600,
            }}
          >
            {pin}
          </div>
        )}
      </div>
    );
  }

  // ===================== LONG PLATE (cars, taxis, commercial, EVs) =====================
  // Real spec: ~520mm × 120mm (ratio ~4.33:1)
  const W = 540 * scale;
  const H = 125 * scale;
  return (
    <div
      className={cn('kl-plate relative', plateClass)}
      style={{ width: `${W}px`, height: `${H}px` }}
    >
      {/* Top-left HSRP marks: IND strip + Chakra */}
      <div
        className="absolute z-20 flex items-center gap-2"
        style={{ top: `${8 * scale}px`, left: `${12 * scale}px` }}
      >
        <IndStrip height={20 * scale} />
        <AshokChakra size={22 * scale} />
      </div>

      {/* Main plate text — centered, full width */}
      <div
        className="absolute inset-0 flex items-center justify-center z-10"
        style={{
          paddingLeft: `${12 * scale}px`,
          paddingRight: `${12 * scale}px`,
          paddingTop: `${6 * scale}px`,
        }}
      >
        <div
          className="kl-plate-text kl-plate-text-emboss whitespace-nowrap text-center"
          style={{
            fontSize: `${60 * scale}px`,
            lineHeight: 1,
            letterSpacing: '0.04em',
          }}
        >
          {stateCode} {rtoNum} {series} {displayNum}
        </div>
      </div>

      {/* Bottom-left laser-etched PIN */}
      {showPin && (
        <div
          className={cn('absolute z-20 font-mono', pinColor)}
          style={{
            bottom: `${5 * scale}px`,
            left: `${12 * scale}px`,
            fontSize: `${8 * scale}px`,
            letterSpacing: '0.1em',
            fontWeight: 600,
          }}
        >
          {pin}
        </div>
      )}

      {/* Bottom-right HSRP mark (tiny) */}
      {showPin && (
        <div
          className={cn('absolute z-20 font-mono opacity-60', pinColor)}
          style={{
            bottom: `${5 * scale}px`,
            right: `${12 * scale}px`,
            fontSize: `${7 * scale}px`,
            letterSpacing: '0.15em',
            fontWeight: 600,
          }}
        >
          HSRP · IND
        </div>
      )}
    </div>
  );
}
