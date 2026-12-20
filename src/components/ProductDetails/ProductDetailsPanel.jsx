import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, ShoppingBag, X, Check } from 'lucide-react';
import { COLOR_PALETTES } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';
import ColorSelector from '../ColorSelector/ColorSelector';
import SizeSelector from '../SizeSelector/SizeSelector';
import './ProductDetailsPanel.css';

export default function ProductDetailsPanel({ productOverride = null, onClose }) {
  const {
    activeProduct,
    selectedColor,
    setSelectedColor,
    selectedSize,
    setSelectedSize,
    detailsOpen,
    setDetailsOpen,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const isOpen = Boolean(productOverride) || detailsOpen;
  const product = productOverride || activeProduct;

  const [localColor, setLocalColor] = useState(product.defaultColor);
  const [localSize, setLocalSize] = useState(product.sizes[2] || product.sizes[0]);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (productOverride) {
      setLocalColor(productOverride.defaultColor);
      setLocalSize(productOverride.sizes[2] || productOverride.sizes[0]);
    } else {
      setLocalColor(selectedColor);
      setLocalSize(selectedSize);
    }
  }, [productOverride, selectedColor, selectedSize]);

  const handleClose = () => {
    if (onClose) onClose();
    else setDetailsOpen(false);
  };

  const handleColorPick = (cid) => {
    setLocalColor(cid);
    if (!productOverride) {
      setSelectedColor(cid);
    }
  };

  const handleSizePick = (sz) => {
    setLocalSize(sz);
    if (!productOverride) {
      setSelectedSize(sz);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, localColor, localSize, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  const liked = isWishlisted(product.id);
  const palette = COLOR_PALETTES[localColor] || COLOR_PALETTES.white;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="details-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.aside
            className="details-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Product Details"
          >
            <div className="details-header">
              <div>
                <span className="font-mono details-code">
                  {product.code} · {product.category.toUpperCase()}
                </span>
                <h2 className="font-display details-title">{product.name}</h2>
              </div>
              <button
                type="button"
                className="details-close-btn"
                onClick={handleClose}
                aria-label="Close product details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="details-price-row">
              <span className="details-price font-mono">{formatPrice(product.price)}</span>
              <span className="details-status font-mono">{product.status}</span>
            </div>

            <p className="details-desc">{product.description}</p>

            {/* Technical Specs Grid */}
            <div className="details-specs">
              <div className="spec-cell">
                <span className="spec-label">MATERIAL</span>
                <span className="spec-val">{product.material}</span>
              </div>
              <div className="spec-cell">
                <span className="spec-label">CATEGORY</span>
                <span className="spec-val">{product.category} ({product.gender})</span>
              </div>
              <div className="spec-cell">
                <span className="spec-label">WEIGHT</span>
                <span className="spec-val font-mono">{product.weight}</span>
              </div>
              <div className="spec-cell">
                <span className="spec-label">HEEL DROP</span>
                <span className="spec-val font-mono">{product.drop}</span>
              </div>
            </div>

            {/* Color Selector */}
            <div className="details-section">
              <div className="details-section-head">
                <span>COLORWAY</span>
                <span className="font-mono">{palette.name}</span>
              </div>
              <ColorSelector
                colors={product.colors}
                selectedColor={localColor}
                onSelectColor={handleColorPick}
              />
            </div>

            {/* Size Selector */}
            <div className="details-section">
              <div className="details-section-head">
                <span>SELECT SIZE</span>
                <span className="font-mono">US {localSize}</span>
              </div>
              <SizeSelector
                sizes={product.sizes}
                selectedSize={localSize}
                onSelectSize={handleSizePick}
              />
            </div>

            {/* Actions */}
            <div className="details-actions">
              <button
                type="button"
                className="btn btn-primary details-add-btn"
                onClick={handleAddToCart}
              >
                {justAdded ? <Check size={17} /> : <ShoppingBag size={17} />}
                <span>{justAdded ? 'ADDED TO BAG' : `ADD TO CART — ${formatPrice(product.price)}`}</span>
              </button>

              <button
                type="button"
                className={`btn btn-outline details-wish-btn ${liked ? 'liked' : ''}`}
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
              >
                <Heart size={18} fill={liked ? 'currentColor' : 'none'} />
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
