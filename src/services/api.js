import { PRODUCTS } from '../data/products';

/**
 * Backend-ready API service layer.
 * Replace local implementations with fetch(`${API_BASE}/...`) when
 * connecting to Node.js / Express.js / MongoDB.
 */
const API_BASE = import.meta.env.VITE_API_URL || '';

export const ProductService = {
  async list({ category, gender, search, maxPrice } = {}) {
    if (API_BASE) {
      const params = new URLSearchParams();
      if (category && category !== 'All') params.set('category', category);
      if (gender && gender !== 'All') params.set('gender', gender);
      if (search) params.set('search', search);
      if (maxPrice) params.set('maxPrice', String(maxPrice));
      const res = await fetch(`${API_BASE}/api/products?${params.toString()}`);
      if (!res.ok) throw new Error('Failed to fetch products');
      return res.json();
    }

    return PRODUCTS.filter((p) => {
      if (category && category !== 'All' && p.category !== category) return false;
      if (gender && gender !== 'All' && p.gender !== gender && p.gender !== 'Unisex') return false;
      if (maxPrice && p.price > maxPrice) return false;
      if (search) {
        const q = search.toLowerCase();
        const hay = `${p.name} ${p.tagline} ${p.category} ${p.material} ${p.code}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  },

  async getBySlug(slug) {
    if (API_BASE) {
      const res = await fetch(`${API_BASE}/api/products/${slug}`);
      if (!res.ok) throw new Error('Product not found');
      return res.json();
    }
    return PRODUCTS.find((p) => p.slug === slug) || null;
  },
};

export const CartService = {
  loadLocal() {
    try {
      const raw = localStorage.getItem('jodax_cart_v1');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },
  saveLocal(items) {
    try {
      localStorage.setItem('jodax_cart_v1', JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  },
};

export const WishlistService = {
  loadLocal() {
    try {
      const raw = localStorage.getItem('jodax_wishlist_v1');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },
  saveLocal(ids) {
    try {
      localStorage.setItem('jodax_wishlist_v1', JSON.stringify(ids));
    } catch {
      // ignore storage quota errors
    }
  },
};
