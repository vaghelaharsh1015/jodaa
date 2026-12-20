import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { COLOR_PALETTES, PRODUCTS } from '../data/products';
import { CartService, WishlistService } from '../services/api';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  // Single source of truth for Hero + Carousel + 3D Shoe
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProduct = PRODUCTS[activeIndex];

  const [selectedColor, setSelectedColor] = useState(activeProduct.defaultColor);
  const [selectedSize, setSelectedSize] = useState(activeProduct.sizes[2] || activeProduct.sizes[0]);

  // 3D Interaction states
  const [exploded, setExploded] = useState(false);
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [cameraPreset, setCameraPreset] = useState('hero');
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoomSignal, setZoomSignal] = useState({ dir: 0, tick: 0 });
  const [resetSignal, setResetSignal] = useState(0);

  // 25-second Timeline Presentation Mode
  const [timelineEnabled, setTimelineEnabled] = useState(false);
  const [timelinePlaying, setTimelinePlaying] = useState(false);
  const [timelineTime, setTimelineTime] = useState(0); // 0 to 25 seconds

  // UI Drawers & Panels
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Cart & Wishlist persisted locally (ready for backend sync)
  const [cart, setCart] = useState(() => CartService.loadLocal());
  const [wishlist, setWishlist] = useState(() => WishlistService.loadLocal());

  useEffect(() => {
    CartService.saveLocal(cart);
  }, [cart]);

  useEffect(() => {
    WishlistService.saveLocal(wishlist);
  }, [wishlist]);

  const selectProductByIndex = useCallback((index) => {
    const wrapped = ((index % PRODUCTS.length) + PRODUCTS.length) % PRODUCTS.length;
    setActiveIndex(wrapped);
    const nextProd = PRODUCTS[wrapped];
    setSelectedColor(nextProd.defaultColor);
    setSelectedSize(nextProd.sizes[2] || nextProd.sizes[0]);
    setSelectedComponent(null);
  }, []);

  const selectProductById = useCallback(
    (id) => {
      const idx = PRODUCTS.findIndex((p) => p.id === id);
      if (idx !== -1) selectProductByIndex(idx);
    },
    [selectProductByIndex]
  );

  const nextProduct = useCallback(() => {
    selectProductByIndex(activeIndex + 1);
  }, [activeIndex, selectProductByIndex]);

  const prevProduct = useCallback(() => {
    selectProductByIndex(activeIndex - 1);
  }, [activeIndex, selectProductByIndex]);

  const toggleExploded = useCallback(() => {
    setExploded((prev) => {
      const next = !prev;
      if (!next) setSelectedComponent(null);
      return next;
    });
  }, []);

  const reassembleShoe = useCallback(() => {
    setExploded(false);
    setSelectedComponent(null);
  }, []);

  const reset3DView = useCallback(() => {
    setExploded(false);
    setSelectedComponent(null);
    setCameraPreset('hero');
    setAutoRotate(true);
    setTimelineEnabled(false);
    setTimelinePlaying(false);
    setTimelineTime(0);
    setResetSignal((t) => t + 1);
  }, []);

  const triggerZoom = useCallback((dir) => {
    setZoomSignal((prev) => ({ dir, tick: prev.tick + 1 }));
  }, []);

  // Cart Actions
  const addToCart = useCallback((product, colorId, size, quantity = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.productId === product.id && item.colorId === colorId && item.size === size
      );
      if (idx > -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + quantity };
        return copy;
      }
      return [
        ...prev,
        {
          productId: product.id,
          slug: product.slug,
          code: product.code,
          name: product.name,
          price: product.price,
          colorId,
          colorName: COLOR_PALETTES[colorId]?.name || colorId,
          colorHex: COLOR_PALETTES[colorId]?.hex || '#111111',
          size,
          quantity,
        },
      ];
    });
    setCartOpen(true);
  }, []);

  const updateCartQuantity = useCallback((productId, colorId, size, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (
            item.productId === productId &&
            item.colorId === colorId &&
            item.size === size
          ) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((productId, colorId, size) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(item.productId === productId && item.colorId === colorId && item.size === size)
      )
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  // Wishlist Actions
  const toggleWishlist = useCallback((productId) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  }, []);

  const isWishlisted = useCallback(
    (productId) => wishlist.includes(productId),
    [wishlist]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const activePalette = COLOR_PALETTES[selectedColor] || COLOR_PALETTES.white;

  const value = {
    products: PRODUCTS,
    activeIndex,
    activeProduct,
    selectedColor,
    setSelectedColor,
    activePalette,
    selectedSize,
    setSelectedSize,
    selectProductByIndex,
    selectProductById,
    nextProduct,
    prevProduct,
    exploded,
    setExploded,
    toggleExploded,
    reassembleShoe,
    selectedComponent,
    setSelectedComponent,
    cameraPreset,
    setCameraPreset,
    autoRotate,
    setAutoRotate,
    zoomSignal,
    triggerZoom,
    resetSignal,
    reset3DView,
    timelineEnabled,
    setTimelineEnabled,
    timelinePlaying,
    setTimelinePlaying,
    timelineTime,
    setTimelineTime,
    detailsOpen,
    setDetailsOpen,
    cart,
    cartCount,
    cartSubtotal,
    cartOpen,
    setCartOpen,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    wishlist,
    wishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    isWishlisted,
    searchOpen,
    setSearchOpen,
    searchQuery,
    setSearchQuery,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
