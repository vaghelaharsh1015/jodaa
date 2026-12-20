import React from 'react';
import { COLOR_PALETTES } from '../../data/products';

export default function ColorSelector({
  colors = [],
  selectedColor,
  onSelectColor,
  compact = false,
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: compact ? '0.45rem' : '0.6rem', flexWrap: 'wrap' }}>
      {colors.map((colorId) => {
        const pal = COLOR_PALETTES[colorId];
        if (!pal) return null;
        const active = selectedColor === colorId;
        return (
          <button
            key={colorId}
            type="button"
            onClick={() => onSelectColor(colorId)}
            title={pal.name}
            aria-label={`Select color ${pal.name}`}
            aria-pressed={active}
            style={{
              width: compact ? '24px' : '30px',
              height: compact ? '24px' : '30px',
              borderRadius: '50%',
              background:
                colorId === 'custom'
                  ? `linear-gradient(135deg, ${pal.hex} 50%, ${pal.accentHex} 50%)`
                  : pal.hex,
              border: active ? '2px solid var(--bg-dark)' : '1px solid rgba(14,14,16,0.22)',
              boxShadow: active
                ? '0 0 0 3px var(--bg-primary), 0 0 0 4.5px var(--accent)'
                : 'inset 0 1px 2px rgba(0,0,0,0.12)',
              transition: 'transform 0.18s ease, box-shadow 0.18s ease',
              transform: active ? 'scale(1.1)' : 'scale(1)',
            }}
          />
        );
      })}
    </div>
  );
}
