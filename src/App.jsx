import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import CartDrawer from './components/CartDrawer/CartDrawer';
import WishlistDrawer from './components/Wishlist/WishlistDrawer';
import ProductDetailsPanel from './components/ProductDetails/ProductDetailsPanel';
import HomePage from './pages/Home/HomePage';

// Lazy-load secondary routes for faster initial 3D Hero load
const ShopPage = lazy(() => import('./pages/Shop/ShopPage'));
const ProductPage = lazy(() => import('./pages/Product/ProductPage'));
const AboutPage = lazy(() => import('./pages/About/AboutPage'));
const ContactPage = lazy(() => import('./pages/Contact/ContactPage'));
const CartPage = lazy(() => import('./pages/Cart/CartPage'));

function RouteLoader() {
  return (
    <div
      style={{
        minHeight: '60vh',
        display: 'grid',
        placeItems: 'center',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.8rem',
        color: 'var(--text-muted)',
      }}
    >
      LOADING JODAX MODULE...
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <Navbar />
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product/:slug" element={<ProductPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
        <Footer />
        <ProductDetailsPanel />
        <CartDrawer />
        <WishlistDrawer />
      </StoreProvider>
    </BrowserRouter>
  );
}
