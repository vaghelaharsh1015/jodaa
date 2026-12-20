import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';
import './CartDrawer.css';

export default function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div
          className="drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setCartOpen(false)}
        >
          <motion.aside
            className="drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Shopping Bag"
          >
            <div className="drawer-header">
              <div className="drawer-title-wrap">
                <ShoppingBag size={18} />
                <h2 className="font-display">YOUR BAG</h2>
                <span className="font-mono drawer-count">({cart.length})</span>
              </div>
              <button
                type="button"
                className="drawer-close"
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
              >
                <X size={20} />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="drawer-empty">
                <ShoppingBag size={36} strokeWidth={1.3} />
                <p>Your JODAX bag is currently empty.</p>
                <Link
                  to="/shop"
                  className="btn btn-primary btn-sm"
                  onClick={() => setCartOpen(false)}
                >
                  Explore Collection
                </Link>
              </div>
            ) : (
              <>
                <div className="drawer-items">
                  {cart.map((item) => (
                    <div
                      key={`${item.productId}-${item.colorId}-${item.size}`}
                      className="cart-item"
                    >
                      <div
                        className="cart-item-swatch"
                        style={{ background: item.colorHex }}
                        aria-hidden="true"
                      />
                      <div className="cart-item-info">
                        <div className="cart-item-top">
                          <Link
                            to={`/product/${item.slug}`}
                            className="cart-item-name font-display"
                            onClick={() => setCartOpen(false)}
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            className="cart-remove-btn"
                            onClick={() =>
                              removeFromCart(item.productId, item.colorId, item.size)
                            }
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <div className="cart-item-meta font-mono">
                          <span>{item.colorName}</span>
                          <span>·</span>
                          <span>US {item.size}</span>
                        </div>
                        <div className="cart-item-bottom">
                          <div className="qty-control">
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(item.productId, item.colorId, item.size, -1)
                              }
                              aria-label="Decrease quantity"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="font-mono">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(item.productId, item.colorId, item.size, 1)
                              }
                              aria-label="Increase quantity"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <span className="cart-item-price font-mono">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="drawer-footer">
                  <div className="drawer-row">
                    <span>Subtotal</span>
                    <strong className="font-mono">{formatPrice(cartSubtotal)}</strong>
                  </div>
                  <div className="drawer-row muted">
                    <span>Express Shipping</span>
                    <span className="font-mono">{cartSubtotal >= 250 ? 'FREE' : '$15'}</span>
                  </div>
                  <Link
                    to="/cart"
                    className="btn btn-primary drawer-checkout-btn"
                    onClick={() => setCartOpen(false)}
                  >
                    <span>PROCEED TO CHECKOUT</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
