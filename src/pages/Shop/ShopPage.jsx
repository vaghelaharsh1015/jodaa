import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../../data/products';
import ProductCard from '../../components/ProductCard/ProductCard';
import ProductDetailsPanel from '../../components/ProductDetails/ProductDetailsPanel';
import { formatPrice } from '../../utils/formatters';
import './ShopPage.css';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [gender, setGender] = useState(searchParams.get('gender') || 'All');
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [maxPrice, setMaxPrice] = useState(350);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    const g = searchParams.get('gender');
    const c = searchParams.get('category');
    const q = searchParams.get('q');
    if (g) setGender(g);
    if (c) setCategory(c);
    if (q !== null) setQuery(q);
  }, [searchParams]);

  const filtered = PRODUCTS.filter((p) => {
    if (category !== 'All' && p.category !== category) return false;
    if (gender !== 'All' && p.gender !== gender && p.gender !== 'Unisex') return false;
    if (p.price > maxPrice) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      const hay = `${p.name} ${p.tagline} ${p.category} ${p.material} ${p.code}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const resetFilters = () => {
    setCategory('All');
    setGender('All');
    setQuery('');
    setMaxPrice(350);
    setSearchParams({});
  };

  return (
    <main className="shop-page container">
      <div className="shop-header">
        <div>
          <span className="font-mono shop-eyebrow">JODAX ARCHIVE</span>
          <h1 className="font-display shop-title">ALL FOOTWEAR</h1>
        </div>
        <span className="font-mono shop-count">{filtered.length} SILHOUETTES</span>
      </div>

      {/* Filter Bar */}
      <div className="shop-controls glass-panel">
        <div className="shop-search">
          <Search size={16} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by model, material, or code..."
            aria-label="Search products"
          />
        </div>

        <div className="shop-filter-group">
          <SlidersHorizontal size={15} />
          <div className="shop-pills">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="shop-filter-row">
          <div className="shop-gender-pills">
            {['All', 'Men', 'Women'].map((g) => (
              <button
                key={g}
                type="button"
                className={`filter-pill ${gender === g ? 'active' : ''}`}
                onClick={() => setGender(g)}
              >
                {g}
              </button>
            ))}
          </div>

          <div className="shop-price-filter">
            <label htmlFor="price-range" className="font-mono">
              MAX: {formatPrice(maxPrice)}
            </label>
            <input
              id="price-range"
              type="range"
              min={200}
              max={350}
              step={5}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="shop-empty">
          <p>No JODAX sneakers match your current filters.</p>
          <button type="button" className="btn btn-primary btn-sm" onClick={resetFilters}>
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="shop-grid">
          {filtered.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              onQuickView={(p) => setQuickViewProduct(p)}
            />
          ))}
        </div>
      )}

      {quickViewProduct && (
        <ProductDetailsPanel
          productOverride={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </main>
  );
}
