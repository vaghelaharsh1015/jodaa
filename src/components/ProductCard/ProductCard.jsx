import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, ArrowUpRight } from 'lucide-react';
import { COLOR_PALETTES } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';
import './ProductCard.css';

export default function ProductCard({ product, onQuickView }) {
  const { isWishlisted, toggleWishlist, selectProductById } = useStore();
  const liked = isWishlisted(product.id);
  const pal = COLOR_PALETTES[product.defaultColor] || COLOR_PALETTES.white;

  return (
    <article className="product-card">
      <div className="product-card-media">
        <div className="product-card-top">
          <span className="product-card-code font-mono">{product.code}</span>
          <button
            type="button"
            className={`card-wish-btn ${liked ? 'liked' : ''}`}
            onClick={() => toggleWishlist(product.id)}
            aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Procedural Sneaker Preview */}
        <Link
          to={`/product/${product.slug}`}
          className="product-card-art"
          onClick={() => selectProductById(product.id)}
        >
          <svg viewBox="0 0 260 140" className="card-shoe-svg" aria-hidden="true">
            <ellipse cx="130" cy="122" rx="88" ry="8" fill="rgba(14,14,16,0.1)" />
            <path d="M36 104 Q130 112 224 98 L220 110 Q130 122 36 114 Z" fill={pal.outsoleHex} />
            <path
              d="M34 94 Q130 102 226 88 L224 100 Q130 112 36 104 Z"
              fill={pal.soleHex}
              stroke="rgba(14,14,16,0.12)"
              strokeWidth="1.5"
            />
            <rect x="54" y="94" width="38" height="8" rx="4" fill={pal.accentHex} />
            <path
              d="M38 94 Q34 62 52 44 Q78 55 104 48 Q132 36 156 54 Q192 64 224 80 Q230 86 225 90 Q130 102 38 94 Z"
              fill={pal.hex}
              stroke={pal.secondaryHex}
              strokeWidth="1.5"
            />
            <path
              d="M70 76 Q130 62 186 76"
              fill="none"
              stroke={pal.accentHex}
              strokeWidth="5"
              strokeLinecap="round"
            />
          </svg>
        </Link>

        <div className="product-card-hover-actions">
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => onQuickView && onQuickView(product)}
          >
            <Eye size={14} />
            <span>Quick View</span>
          </button>
          <Link
            to={`/product/${product.slug}`}
            className="btn btn-primary btn-sm"
            onClick={() => selectProductById(product.id)}
          >
            <span>Inspect 3D</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      <div className="product-card-body">
        <div className="product-card-meta">
          <span className="product-card-cat">{product.category}</span>
          <span className="product-card-status font-mono">{product.status}</span>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="product-card-title font-display"
          onClick={() => selectProductById(product.id)}
        >
          {product.name}
        </Link>

        <div className="product-card-footer">
          <div className="product-card-swatches">
            {product.colors.slice(0, 5).map((cid) => {
              const c = COLOR_PALETTES[cid];
              return (
                <span
                  key={cid}
                  className="mini-swatch"
                  style={{ background: c?.hex }}
                  title={c?.name}
                />
              );
            })}
          </div>
          <span className="product-card-price font-mono">{formatPrice(product.price)}</span>
        </div>
      </div>
    </article>
  );
}
