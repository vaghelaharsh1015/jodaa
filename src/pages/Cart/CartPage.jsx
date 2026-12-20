import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, ShieldCheck } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';

export default function CartPage() {
  const { cart, cartSubtotal, updateCartQuantity, removeFromCart } = useStore();
  const [shippingForm, setShippingForm] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postal: '',
  });
  const [reviewReady, setReviewReady] = useState(false);

  const shippingCost = cartSubtotal >= 250 || cartSubtotal === 0 ? 0 : 15;
  const estimatedTax = Math.round(cartSubtotal * 0.08);
  const grandTotal = cartSubtotal + shippingCost + estimatedTax;

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    setReviewReady(true);
  };

  return (
    <main className="container" style={{ paddingTop: 'calc(var(--nav-height) + 2.5rem)', paddingBottom: '4rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--accent)', letterSpacing: '0.14em', fontWeight: 600 }}>
          JODAX CHECKOUT
        </span>
        <h1 className="font-display" style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.75rem)', marginTop: '0.25rem' }}>
          SHOPPING BAG & ORDER REVIEW
        </h1>
      </div>

      {cart.length === 0 ? (
        <div className="glass-panel" style={{ padding: '4rem 1.5rem', borderRadius: 'var(--radius-lg)', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <ShoppingBag size={40} strokeWidth={1.3} color="var(--text-muted)" />
          <p style={{ color: 'var(--text-secondary)' }}>Your bag is empty. Discover your next pair in 3D.</p>
          <Link to="/shop" className="btn btn-primary">
            Explore Sneakers
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', alignItems: 'start' }}>
          {/* Items Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.colorId}-${item.size}`}
                className="cart-item"
                style={{ padding: '1.1rem' }}
              >
                <div
                  className="cart-item-swatch"
                  style={{ background: item.colorHex, width: '64px', height: '64px' }}
                />
                <div className="cart-item-info">
                  <div className="cart-item-top">
                    <Link to={`/product/${item.slug}`} className="cart-item-name font-display" style={{ fontSize: '1rem' }}>
                      {item.name}
                    </Link>
                    <button
                      type="button"
                      className="cart-remove-btn"
                      onClick={() => removeFromCart(item.productId, item.colorId, item.size)}
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="cart-item-meta font-mono">
                    <span>{item.code}</span>
                    <span>·</span>
                    <span>{item.colorName}</span>
                    <span>·</span>
                    <span>US {item.size}</span>
                  </div>
                  <div className="cart-item-bottom" style={{ marginTop: '0.5rem' }}>
                    <div className="qty-control">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.productId, item.colorId, item.size, -1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="font-mono">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.productId, item.colorId, item.size, 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <strong className="font-mono">{formatPrice(item.price * item.quantity)}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout Form & Summary */}
          <form
            onSubmit={handleCheckoutSubmit}
            className="glass-panel"
            style={{ padding: '1.5rem', borderRadius: 'var(--radius-lg)', display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            <h2 className="font-display" style={{ fontSize: '1.2rem' }}>Shipping & Order Summary</h2>

            <div style={{ display: 'grid', gap: '0.65rem' }}>
              <input
                required
                type="text"
                placeholder="Full Name"
                value={shippingForm.fullName}
                onChange={(e) => setShippingForm({ ...shippingForm, fullName: e.target.value })}
                style={{ padding: '0.65rem 0.9rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}
              />
              <input
                required
                type="email"
                placeholder="Email Address"
                value={shippingForm.email}
                onChange={(e) => setShippingForm({ ...shippingForm, email: e.target.value })}
                style={{ padding: '0.65rem 0.9rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}
              />
              <input
                required
                type="text"
                placeholder="Street Address"
                value={shippingForm.address}
                onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                style={{ padding: '0.65rem 0.9rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}
              />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                <input
                  required
                  type="text"
                  placeholder="City"
                  value={shippingForm.city}
                  onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                  style={{ padding: '0.65rem 0.9rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}
                />
                <input
                  required
                  type="text"
                  placeholder="Postal Code"
                  value={shippingForm.postal}
                  onChange={(e) => setShippingForm({ ...shippingForm, postal: e.target.value })}
                  style={{ padding: '0.65rem 0.9rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}
                />
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal</span>
                <span className="font-mono">{formatPrice(cartSubtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Shipping</span>
                <span className="font-mono">{shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Estimated Tax (8%)</span>
                <span className="font-mono">{formatPrice(estimatedTax)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: 700, paddingTop: '0.4rem', borderTop: '1px solid var(--border-subtle)' }}>
                <span>Total</span>
                <span className="font-mono" style={{ color: 'var(--accent)' }}>{formatPrice(grandTotal)}</span>
              </div>
            </div>

            {reviewReady ? (
              <div
                style={{
                  padding: '0.85rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--accent)',
                  fontSize: '0.82rem',
                  lineHeight: 1.5,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                  <ShieldCheck size={16} color="var(--accent)" />
                  <span>Order Payload Prepared</span>
                </div>
                Shipping details for <strong>{shippingForm.fullName}</strong> ({formatPrice(grandTotal)}) are validated and ready for payment gateway & backend API integration (`POST /api/orders`).
              </div>
            ) : (
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                REVIEW ORDER & CONTINUE
              </button>
            )}
          </form>
        </div>
      )}
    </main>
  );
}
