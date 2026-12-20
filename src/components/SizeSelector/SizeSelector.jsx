import React from 'react';

export default function SizeSelector({ sizes = [], selectedSize, onSelectSize }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(52px, 1fr))', gap: '0.5rem' }}>
      {sizes.map((size) => {
        const active = selectedSize === size;
        return (
          <button
            key={size}
            type="button"
            onClick={() => onSelectSize(size)}
            aria-pressed={active}
            style={{
              padding: '0.55rem 0.4rem',
              borderRadius: 'var(--radius-sm)',
              border: active ? '1.5px solid var(--bg-dark)' : '1px solid var(--border-subtle)',
              background: active ? 'var(--bg-dark)' : 'var(--bg-surface)',
              color: active ? 'var(--text-inverse)' : 'var(--text-primary)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              fontWeight: 600,
              transition: 'all 0.18s ease',
            }}
          >
            US {size}
          </button>
        );
      })}
    </div>
  );
}
