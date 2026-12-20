import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  Box,
  Info,
  RotateCw,
  ShoppingBag,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import Shoe3DCanvas from '../../components/Shoe3D/Shoe3DCanvas';
import ShoeCarousel from '../../components/ShoeCarousel/ShoeCarousel';
import ColorSelector from '../../components/ColorSelector/ColorSelector';
import ExplodedViewPanel from '../../components/ExplodedView/ExplodedViewPanel';
import TimelineControls from '../../components/TimelineControls/TimelineControls';
import ProductCard from '../../components/ProductCard/ProductCard';
import ProductDetailsPanel from '../../components/ProductDetails/ProductDetailsPanel';
import { CATEGORIES, PRODUCTS } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';
import './HomePage.css';

gsap.registerPlugin(ScrollTrigger);

const ANGLES = [
  { id: 'hero', label: 'HERO' },
  { id: 'front', label: 'FRONT' },
  { id: 'side', label: 'SIDE' },
  { id: 'back', label: 'BACK' },
  { id: 'top', label: 'TOP' },
];

export default function HomePage() {
  const {
    activeProduct,
    activeIndex,
    selectedColor,
    setSelectedColor,
    activePalette,
    exploded,
    toggleExploded,
    selectedComponent,
    setSelectedComponent,
    cameraPreset,
    setCameraPreset,
    autoRotate,
    setAutoRotate,
    zoomSignal,
    triggerZoom,
    resetSignal,
    timelineEnabled,
    timelineTime,
    setDetailsOpen,
  } = useStore();

  const [collectionCat, setCollectionCat] = useState('All');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const heroLeftRef = useRef(null);
  const heroRightRef = useRef(null);
  const collectionRef = useRef(null);

  // GSAP Hero Entrance & Scroll-based Collection transition
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(heroLeftRef.current, {
        y: 26,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
      });
      gsap.from(heroRightRef.current, {
        y: 26,
        opacity: 0,
        duration: 0.85,
        delay: 0.12,
        ease: 'power3.out',
      });
      if (collectionRef.current) {
        gsap.from(collectionRef.current.querySelectorAll('.collection-animate'), {
          y: 28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: collectionRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      }
    });
    return () => ctx.revert();
  }, []);

  const filteredCollection =
    collectionCat === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === collectionCat);

  return (
    <main className="home-page">
      {/* FULL-SCREEN 3D HERO */}
      <section className="hero-section">
        {/* Subtle Circular Architectural Background Rings */}
        <div className="hero-rings" aria-hidden="true">
          <div className="ring ring-outer" />
          <div className="ring ring-inner" />
        </div>

        {/* Center 3D Sneaker Canvas */}
        <div className="hero-canvas-layer">
          <Shoe3DCanvas
            product={activeProduct}
            colorId={selectedColor}
            exploded={exploded}
            selectedComponent={selectedComponent}
            onSelectComponent={setSelectedComponent}
            cameraPreset={cameraPreset}
            autoRotate={autoRotate}
            zoomSignal={zoomSignal}
            resetSignal={resetSignal}
            timelineEnabled={timelineEnabled}
            timelineTime={timelineTime}
            enableZoom={true}
          />
        </div>

        {/* Hero HUD Grid */}
        <div className="container hero-hud">
          {/* LEFT SIDE */}
          <div className="hero-left" ref={heroLeftRef}>
            <div className="hero-eyebrow font-mono">
              <span className="eyebrow-dot" />
              <span>JODAX ORIGINALS · જોડા</span>
            </div>

            <h1 className="hero-heading font-display">
              STEP INTO
              <br />
              YOUR STYLE.
            </h1>

            <p className="hero-tagline">{activeProduct.tagline}</p>

            <div className="hero-product-summary">
              <div>
                <div className="hero-prod-name font-display">{activeProduct.name}</div>
                <div className="hero-prod-cat font-mono">
                  {activeProduct.category} · {activeProduct.code}
                </div>
              </div>
              <div className="hero-prod-price font-mono">
                {formatPrice(activeProduct.price)}
              </div>
            </div>

            <div className="hero-cta-row">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setDetailsOpen(true)}
              >
                <ShoppingBag size={16} />
                <span>Shop Now</span>
              </button>

              <button
                type="button"
                className={`btn ${exploded ? 'btn-accent' : 'btn-outline'}`}
                onClick={toggleExploded}
              >
                <Box size={16} />
                <span>{exploded ? 'Reassemble' : 'Explore 3D'}</span>
              </button>

              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setDetailsOpen(true)}
              >
                <Info size={16} />
                <span>View Details</span>
              </button>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="hero-right" ref={heroRightRef}>
            <div className="telemetry-card glass-panel">
              <div className="telemetry-row">
                <span className="t-label">MODEL</span>
                <span className="t-val font-mono">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(PRODUCTS.length).padStart(2, '0')}
                </span>
              </div>
              <div className="telemetry-row">
                <span className="t-label">COLOR</span>
                <span className="t-val">
                  <span
                    className="inline-swatch"
                    style={{ background: activePalette.hex }}
                  />
                  {activePalette.name}
                </span>
              </div>
              <div className="telemetry-row">
                <span className="t-label">MATERIAL</span>
                <span className="t-val">{activeProduct.material}</span>
              </div>
              <div className="telemetry-row">
                <span className="t-label">STATUS</span>
                <span className="t-val status-pill font-mono">{activeProduct.status}</span>
              </div>
              <div className="telemetry-hint font-mono">
                DRAG TO ROTATE 360° · SCROLL TO ZOOM
              </div>
            </div>

            {/* Camera Angle & Zoom Controls */}
            <div className="camera-controls glass-panel">
              <div className="angle-pills">
                {ANGLES.map((ang) => (
                  <button
                    key={ang.id}
                    type="button"
                    className={`angle-btn font-mono ${cameraPreset === ang.id ? 'active' : ''}`}
                    onClick={() => setCameraPreset(ang.id)}
                  >
                    {ang.label}
                  </button>
                ))}
              </div>
              <div className="zoom-row">
                <button
                  type="button"
                  className="zoom-btn"
                  onClick={() => triggerZoom(1)}
                  aria-label="Zoom in"
                  title="Zoom In"
                >
                  <ZoomIn size={15} />
                </button>
                <button
                  type="button"
                  className="zoom-btn"
                  onClick={() => triggerZoom(-1)}
                  aria-label="Zoom out"
                  title="Zoom Out"
                >
                  <ZoomOut size={15} />
                </button>
                <button
                  type="button"
                  className={`zoom-btn ${autoRotate ? 'active' : ''}`}
                  onClick={() => setAutoRotate((r) => !r)}
                  aria-label="Toggle auto rotation"
                  title="Auto-Rotate"
                >
                  <RotateCw size={15} />
                </button>
              </div>
            </div>

            {/* Exploded View & 25s Timeline Controls */}
            <ExplodedViewPanel />
            <TimelineControls />
          </div>
        </div>

        {/* BOTTOM HUD: Color Selector + Circular Carousel + Scroll Indicator */}
        <div className="hero-bottom">
          <div className="container hero-bottom-inner">
            <div className="hero-color-box glass-panel">
              <span className="font-mono color-box-label">CUSTOMIZE</span>
              <ColorSelector
                colors={activeProduct.colors}
                selectedColor={selectedColor}
                onSelectColor={setSelectedColor}
                compact
              />
            </div>

            <ShoeCarousel />

            <a href="#collection" className="scroll-indicator font-mono">
              <span>COLLECTION</span>
              <ArrowDown size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* PRODUCT COLLECTION SECTION */}
      <section id="collection" className="collection-section container" ref={collectionRef}>
        <div className="collection-header collection-animate">
          <div>
            <span className="section-eyebrow font-mono">CURATED LINEUP</span>
            <h2 className="section-title font-display">THE JODAX COLLECTION</h2>
          </div>

          <div className="collection-filters">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${collectionCat === cat ? 'active' : ''}`}
                onClick={() => setCollectionCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="collection-grid">
          {filteredCollection.map((prod) => (
            <div key={prod.id} className="collection-animate">
              <ProductCard
                product={prod}
                onQuickView={(p) => setQuickViewProduct(p)}
              />
            </div>
          ))}
        </div>

        <div className="collection-cta">
          <Link to="/shop" className="btn btn-outline">
            VIEW FULL CATALOG & FILTERS
          </Link>
        </div>
      </section>

      {/* Quick View Details Panel (when triggered from Collection cards) */}
      {quickViewProduct && (
        <ProductDetailsPanel
          productOverride={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </main>
  );
}
