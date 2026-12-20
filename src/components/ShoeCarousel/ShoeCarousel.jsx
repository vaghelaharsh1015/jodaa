import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { COLOR_PALETTES } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';
import './ShoeCarousel.css';

export default function ShoeCarousel() {
  const { products, activeIndex, selectProductByIndex, nextProduct, prevProduct } = useStore();
  const touchStartX = useRef(null);
  const wheelLock = useRef(false);

  const handleWheel = (e) => {
    if (wheelLock.current) return;
    if (Math.abs(e.deltaY) > 12 || Math.abs(e.deltaX) > 12) {
      wheelLock.current = true;
      if (e.deltaY > 0 || e.deltaX > 0) nextProduct();
      else prevProduct();
      setTimeout(() => {
        wheelLock.current = false;
      }, 280);
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (dx > 36) prevProduct();
    else if (dx < -36) nextProduct();
    touchStartX.current = null;
  };

  const total = products.length;

  return (
    <div
      className="circular-carousel"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-label="Circular Sneaker Carousel"
    >
      <button
        type="button"
        className="carousel-nav-btn glass-panel"
        onClick={prevProduct}
        aria-label="Previous sneaker"
      >
        <ChevronLeft size={16} />
      </button>

      <div className="carousel-arc-stage">
        <div className="carousel-arc-ring" aria-hidden="true" />
        {products.map((prod, idx) => {
          // Shortest signed circular distance from activeIndex
          let offset = idx - activeIndex;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;

          const angleRad = offset * 0.48; // ~27.5 deg step along circular path
          const radius = 230;
          const x = Math.sin(angleRad) * radius;
          const y = (1 - Math.cos(angleRad)) * 85;
          const scale = offset === 0 ? 1.06 : Math.max(0.72, 1 - Math.abs(offset) * 0.14);
          const opacity = Math.abs(offset) > 2 ? 0 : 1 - Math.abs(offset) * 0.25;
          const zIndex = 10 - Math.abs(offset);
          const isActive = offset === 0;
          const pal = COLOR_PALETTES[prod.defaultColor] || COLOR_PALETTES.white;

          return (
            <button
              key={prod.id}
              type="button"
              className={`carousel-node ${isActive ? 'active' : ''}`}
              style={{
                transform: `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(${offset * 6}deg)`,
                opacity,
                zIndex,
                pointerEvents: Math.abs(offset) > 2 ? 'none' : 'auto',
              }}
              onClick={() => selectProductByIndex(idx)}
              aria-current={isActive ? 'true' : 'false'}
              aria-label={`Select ${prod.name}`}
            >
              <span className="node-num font-mono">{prod.number}</span>
              <svg viewBox="0 0 120 68" className="node-shoe-svg" aria-hidden="true">
                <path
                  d="M16 50 Q60 54 106 47 L104 54 Q60 60 16 56 Z"
                  fill={pal.outsoleHex}
                />
                <path
                  d="M18 48 Q16 32 25 22 Q38 28 52 24 Q66 20 76 28 Q94 34 106 42 Q108 46 105 48 Q60 54 18 48 Z"
                  fill={pal.hex}
                  stroke={pal.secondaryHex}
                  strokeWidth="1.5"
                />
                <path
                  d="M34 40 Q60 32 88 39"
                  fill="none"
                  stroke={pal.accentHex}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
              <div className="node-meta">
                <span className="node-name">{prod.name.replace('JODAX ', '')}</span>
                <span className="node-price font-mono">{formatPrice(prod.price)}</span>
              </div>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className="carousel-nav-btn glass-panel"
        onClick={nextProduct}
        aria-label="Next sneaker"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
