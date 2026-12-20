import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { COLOR_PALETTES, PRODUCTS } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';
import '../CartDrawer/CartDrawer.css';

export default function WishlistDrawer() {
  const {
    wishlist,
    wishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    addToCart,
    selectProductById,
  } = useStore();

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <AnimatePresence>
      {wishlistOpen && (
        <motion.div
          className="drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setWishlistOpen(false)}
        >
          <motion.aside
            className="drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Wishlist"
          >
            <div className="drawer-header">
              <div className="drawer-title-wrap">
                <Heart size={18} />
                <h2 className="font-display">WISHLIST</h2>
                <span className="font-mono drawer-count">({savedProducts.length})</span>
              </div>
              <button
                type="button"
                className="drawer-close"
                onClick={() => setWishlistOpen(false)}
                aria-label="Close wishlist"
              >
                <X size={20} />
              </button>
            </div>

            {savedProducts.length === 0 ? (
              <div className="drawer-empty">
                <Heart size={36} strokeWidth={1.3} />
                <p>Save your favorite JODAX silhouettes here.</p>
                <Link
                  to="/shop"
                  className="btn btn-primary btn-sm"
                  onClick={() => setWishlistOpen(false)}
                >
                  Browse Sneakers
                </Link>
              </div>
            ) : (
              <div className="drawer-items">
                {savedProducts.map((prod) => {
                  const pal = COLOR_PALETTES[prod.defaultColor] || COLOR_PALETTES.white;
                  return (
                    <div key={prod.id} className="cart-item">
                      <div
                        className="cart-item-swatch"
                        style={{ background: pal.hex }}
                        aria-hidden="true"
                      />
                      <div className="cart-item-info">
                        <div className="cart-item-top">
                          <Link
                            to={`/product/${prod.slug}`}
                            className="cart-item-name font-display"
                            onClick={() => {
                              selectProductById(prod.id);
                              setWishlistOpen(false);
                            }}
                          >
                            {prod.name}
                          </Link>
                          <button
                            type="button"
                            className="cart-remove-btn"
                            onClick={() => toggleWishlist(prod.id)}
                            aria-label="Remove from wishlist"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <div className="cart-item-meta font-mono">
                          <span>{prod.category}</span>
                          <span>·</span>
                          <span>{formatPrice(prod.price)}</span>
                        </div>
                        <div style={{ marginTop: '0.4rem' }}>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => {
                              addToCart(prod, prod.defaultColor, prod.sizes[2] || prod.sizes[0], 1);
                              setWishlistOpen(false);
                            }}
                          >
                            <ShoppingBag size={13} />
                            <span>Move to Bag</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
