import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Heart, Layers, ShoppingBag } from 'lucide-react';
import { COLOR_PALETTES, PRODUCTS } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';
import Shoe3DCanvas from '../../components/Shoe3D/Shoe3DCanvas';
import ColorSelector from '../../components/ColorSelector/ColorSelector';
import SizeSelector from '../../components/SizeSelector/SizeSelector';
import './ProductPage.css';

export default function ProductPage() {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];

  const { addToCart, toggleWishlist, isWishlisted, selectProductById } = useStore();

  const [colorId, setColorId] = useState(product.defaultColor);
  const [size, setSize] = useState(product.sizes[2] || product.sizes[0]);
  const [exploded, setExploded] = useState(false);
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [cameraPreset, setCameraPreset] = useState('hero');

  useEffect(() => {
    setColorId(product.defaultColor);
    setSize(product.sizes[2] || product.sizes[0]);
    setExploded(false);
    setSelectedComponent(null);
    selectProductById(product.id);
  }, [product, selectProductById]);

  const liked = isWishlisted(product.id);
  const palette = COLOR_PALETTES[colorId] || COLOR_PALETTES.white;

  return (
    <main className="product-page container">
      <Link to="/shop" className="back-link font-mono">
        <ArrowLeft size={15} />
        <span>BACK TO COLLECTION</span>
      </Link>

      <div className="product-layout">
        {/* Left: 3D Interactive Stage */}
        <div className="product-3d-stage glass-panel">
          <div className="stage-top-bar">
            <span className="font-mono stage-code">{product.code}</span>
            <div className="stage-angles">
              {['hero', 'front', 'side', 'back', 'top'].map((ang) => (
                <button
                  key={ang}
                  type="button"
                  className={`angle-btn font-mono ${cameraPreset === ang ? 'active' : ''}`}
                  onClick={() => setCameraPreset(ang)}
                >
                  {ang.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="stage-canvas-box">
            <Shoe3DCanvas
              product={product}
              colorId={colorId}
              exploded={exploded}
              selectedComponent={selectedComponent}
              onSelectComponent={setSelectedComponent}
              cameraPreset={cameraPreset}
              autoRotate={!exploded}
            />
          </div>

          <div className="stage-bottom-bar">
            <button
              type="button"
              className={`btn btn-sm ${exploded ? 'btn-accent' : 'btn-outline'}`}
              onClick={() => {
                setExploded((e) => !e);
                setSelectedComponent(null);
              }}
            >
              <Layers size={14} />
              <span>{exploded ? 'REASSEMBLE SHOE' : 'EXPLODE COMPONENTS'}</span>
            </button>

            {selectedComponent && (
              <div className="stage-component-note">
                <strong>{selectedComponent.name}:</strong> {selectedComponent.description}
              </div>
            )}
          </div>
        </div>

        {/* Right: Product Configuration & Buy Box */}
        <div className="product-info-col">
          <span className="font-mono prod-cat-tag">
            {product.category.toUpperCase()} · {product.gender.toUpperCase()}
          </span>
          <h1 className="font-display prod-heading">{product.name}</h1>
          <div className="prod-price-line">
            <span className="font-mono prod-price">{formatPrice(product.price)}</span>
            <span className="font-mono prod-status">{product.status}</span>
          </div>

          <p className="prod-description">{product.description}</p>

          <div className="prod-specs-grid">
            <div>
              <span className="spec-label">MATERIAL</span>
              <p className="spec-val">{product.material}</p>
            </div>
            <div>
              <span className="spec-label">WEIGHT</span>
              <p className="spec-val font-mono">{product.weight}</p>
            </div>
            <div>
              <span className="spec-label">HEEL DROP</span>
              <p className="spec-val font-mono">{product.drop}</p>
            </div>
            <div>
              <span className="spec-label">SKU</span>
              <p className="spec-val font-mono">{product.code}</p>
            </div>
          </div>

          <div className="prod-config-block">
            <div className="config-head">
              <span>COLORWAY</span>
              <span className="font-mono">{palette.name}</span>
            </div>
            <ColorSelector
              colors={product.colors}
              selectedColor={colorId}
              onSelectColor={setColorId}
            />
          </div>

          <div className="prod-config-block">
            <div className="config-head">
              <span>SIZE</span>
              <span className="font-mono">US {size}</span>
            </div>
            <SizeSelector sizes={product.sizes} selectedSize={size} onSelectSize={setSize} />
          </div>

          <div className="prod-buy-row">
            <button
              type="button"
              className="btn btn-primary prod-buy-btn"
              onClick={() => addToCart(product, colorId, size, 1)}
            >
              <ShoppingBag size={17} />
              <span>ADD TO BAG — {formatPrice(product.price)}</span>
            </button>
            <button
              type="button"
              className={`btn btn-outline ${liked ? 'liked' : ''}`}
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
            >
              <Heart size={18} fill={liked ? 'currentColor' : 'none'} color={liked ? 'var(--accent)' : 'currentColor'} />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
