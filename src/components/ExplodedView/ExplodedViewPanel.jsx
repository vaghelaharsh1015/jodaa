import React from 'react';
import { Layers, RotateCcw, Minimize2, X } from 'lucide-react';
import { SHOE_COMPONENTS_META } from '../../data/products';
import { useStore } from '../../context/StoreContext';

export default function ExplodedViewPanel() {
  const {
    exploded,
    toggleExploded,
    reassembleShoe,
    reset3DView,
    selectedComponent,
    setSelectedComponent,
  } = useStore();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', alignItems: 'flex-start' }}>
      {/* Action Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
        <button
          type="button"
          className={`btn btn-sm ${exploded ? 'btn-accent' : 'btn-outline'}`}
          onClick={toggleExploded}
        >
          <Layers size={14} />
          <span>{exploded ? 'EXPLODED VIEW: ON' : 'EXPLODED VIEW'}</span>
        </button>

        {exploded && (
          <button
            type="button"
            className="btn btn-sm btn-outline"
            onClick={reassembleShoe}
          >
            <Minimize2 size={14} />
            <span>REASSEMBLE</span>
          </button>
        )}

        <button
          type="button"
          className="btn btn-sm btn-outline"
          onClick={reset3DView}
          title="Reset 3D camera and assembly"
        >
          <RotateCcw size={14} />
          <span>RESET VIEW</span>
        </button>
      </div>

      {/* Component Pills when Exploded */}
      {exploded && (
        <div
          className="glass-panel"
          style={{
            padding: '0.65rem 0.85rem',
            borderRadius: 'var(--radius-md)',
            maxWidth: '380px',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '0.45rem',
            }}
          >
            <span
              className="font-mono"
              style={{ fontSize: '0.68rem', color: 'var(--text-muted)', letterSpacing: '0.08em' }}
            >
              SELECT A COMPONENT TO INSPECT
            </span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: selectedComponent ? '0.65rem' : 0 }}>
            {SHOE_COMPONENTS_META.map((comp) => {
              const active = selectedComponent?.id === comp.id;
              return (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => setSelectedComponent(active ? null : comp)}
                  style={{
                    padding: '0.28rem 0.6rem',
                    borderRadius: 'var(--radius-pill)',
                    fontSize: '0.68rem',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 600,
                    background: active ? 'var(--accent)' : 'rgba(14,14,16,0.06)',
                    color: active ? '#fff' : 'var(--text-primary)',
                    transition: 'all 0.18s ease',
                  }}
                >
                  {comp.shortLabel}
                </button>
              );
            })}
          </div>

          {selectedComponent && (
            <div
              style={{
                paddingTop: '0.55rem',
                borderTop: '1px solid var(--border-subtle)',
                position: 'relative',
              }}
            >
              <button
                type="button"
                onClick={() => setSelectedComponent(null)}
                aria-label="Close component explanation"
                style={{
                  position: 'absolute',
                  top: '0.55rem',
                  right: 0,
                  color: 'var(--text-muted)',
                }}
              >
                <X size={14} />
              </button>
              <div style={{ fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.2rem' }}>
                {selectedComponent.name}
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                {selectedComponent.description}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
