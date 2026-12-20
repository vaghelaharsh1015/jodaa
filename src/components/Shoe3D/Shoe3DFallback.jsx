import React from 'react';
import { COLOR_PALETTES } from '../../data/products';

/**
 * Graceful 2D architectural fallback when WebGL is unavailable.
 * Responds dynamically to product silhouette & color selection.
 */
export default function Shoe3DFallback({ product, colorId = 'white', exploded = false }) {
  const palette = COLOR_PALETTES[colorId] || COLOR_PALETTES.white;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
      }}
      aria-label={`${product?.name || 'JODAX Sneaker'} 2D Preview`}
    >
      <svg
        viewBox="0 0 480 280"
        style={{
          width: 'min(460px, 85vw)',
          height: 'auto',
          filter: 'drop-shadow(0 24px 32px rgba(14,14,16,0.16))',
        }}
      >
        {/* Outsole */}
        <g transform={exploded ? 'translate(0, 26)' : 'translate(0, 0)'} style={{ transition: 'transform 0.4s ease' }}>
          <path
            d="M55 208 Q240 220 425 198 L420 214 Q240 235 55 220 Z"
            fill={palette.outsoleHex}
          />
        </g>

        {/* Midsole */}
        <g transform={exploded ? 'translate(0, 12)' : 'translate(0, 0)'} style={{ transition: 'transform 0.4s ease' }}>
          <path
            d="M50 185 Q240 198 428 176 L425 200 Q240 220 55 208 Z"
            fill={palette.soleHex}
            stroke="rgba(14,14,16,0.12)"
            strokeWidth="2"
          />
          <rect x="85" y="186" width="68" height="14" rx="7" fill={palette.accentHex} opacity="0.85" />
        </g>

        {/* Upper */}
        <g transform={exploded ? 'translate(0, -14)' : 'translate(0, 0)'} style={{ transition: 'transform 0.4s ease' }}>
          <path
            d="M58 184 Q48 130 74 96 Q115 112 162 104 Q210 86 250 112 Q325 128 418 158 Q432 170 425 178 Q240 198 58 184 Z"
            fill={palette.hex}
            stroke={palette.secondaryHex}
            strokeWidth="2"
          />
          <path
            d="M110 156 Q210 132 330 154"
            fill="none"
            stroke={palette.accentHex}
            strokeWidth="7"
            strokeLinecap="round"
          />
        </g>

        {/* Laces */}
        <g transform={exploded ? 'translate(14, -30)' : 'translate(0, 0)'} style={{ transition: 'transform 0.4s ease' }}>
          <line x1="215" y1="106" x2="245" y2="118" stroke={palette.laceHex} strokeWidth="5" strokeLinecap="round" />
          <line x1="242" y1="115" x2="275" y2="127" stroke={palette.laceHex} strokeWidth="5" strokeLinecap="round" />
          <line x1="270" y1="125" x2="305" y2="136" stroke={palette.laceHex} strokeWidth="5" strokeLinecap="round" />
        </g>
      </svg>
      <span
        style={{
          marginTop: '0.75rem',
          fontSize: '0.72rem',
          fontFamily: 'var(--font-mono)',
          color: 'var(--text-muted)',
          letterSpacing: '0.08em',
        }}
      >
        INTERACTIVE 2D PREVIEW (WEBGL FALLBACK)
      </span>
    </div>
  );
}
