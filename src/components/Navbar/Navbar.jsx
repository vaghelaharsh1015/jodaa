import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import './Navbar.css';

export default function Navbar() {
  const {
    cartCount,
    setCartOpen,
    wishlist,
    setWishlistOpen,
    searchOpen,
    setSearchOpen,
    searchQuery,
    setSearchQuery,
  } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountNote, setAccountNote] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchOpen(false);
    navigate(`/shop${searchQuery.trim() ? `?q=${encodeURIComponent(searchQuery.trim())}` : ''}`);
  };

  return (
    <>
      <header className="navbar">
        <div className="navbar-inner container">
          {/* Logo */}
          <Link to="/" className="navbar-logo" aria-label="JODAX Home">
            <span className="logo-mark font-display">JODAX</span>
            <span className="logo-gujarati" title="Inspired by Gujarati word જોડા">
              જોડા
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="navbar-links" aria-label="Main navigation">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Home
            </NavLink>
            <NavLink to="/shop?gender=Men" className="nav-link">
              Men
            </NavLink>
            <NavLink to="/shop?gender=Women" className="nav-link">
              Women
            </NavLink>
            <NavLink to="/shop" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Collections
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              About
            </NavLink>
          </nav>

          {/* Utility Icons */}
          <div className="navbar-actions">
            <button
              type="button"
              className="nav-icon-btn"
              onClick={() => setSearchOpen((s) => !s)}
              aria-label="Search sneakers"
            >
              <Search size={19} />
            </button>

            <button
              type="button"
              className="nav-icon-btn"
              onClick={() => setWishlistOpen(true)}
              aria-label="Open wishlist"
            >
              <Heart size={19} />
              {wishlist.length > 0 && <span className="nav-badge">{wishlist.length}</span>}
            </button>

            <button
              type="button"
              className="nav-icon-btn"
              onClick={() => setCartOpen(true)}
              aria-label="Open cart"
            >
              <ShoppingBag size={19} />
              {cartCount > 0 && <span className="nav-badge accent">{cartCount}</span>}
            </button>

            <button
              type="button"
              className="nav-icon-btn"
              onClick={() => setAccountNote((a) => !a)}
              aria-label="Account"
              title="Account"
            >
              <User size={19} />
            </button>

            <button
              type="button"
              className="nav-icon-btn mobile-menu-btn"
              onClick={() => setMobileOpen((m) => !m)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Search Bar Dropdown */}
        {searchOpen && (
          <div className="navbar-search-bar glass-panel">
            <form onSubmit={handleSearchSubmit} className="container navbar-search-form">
              <Search size={17} className="search-icon" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search JODAX silhouettes, materials, or codes (e.g. Carbon, Trail, JDX-001)..."
                autoFocus
              />
              <button type="submit" className="btn btn-primary btn-sm">
                Search
              </button>
              <button
                type="button"
                className="nav-icon-btn"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
              >
                <X size={18} />
              </button>
            </form>
          </div>
        )}

        {/* Account Popover */}
        {accountNote && (
          <div className="account-popover glass-panel">
            <div className="account-popover-head">
              <strong>JODAX Member Portal</strong>
              <button type="button" onClick={() => setAccountNote(false)} aria-label="Close">
                <X size={14} />
              </button>
            </div>
            <p>
              Guest session active. Cart and wishlist are synced locally and structured for Node.js/MongoDB authentication.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.6rem' }}>
              <Link to="/cart" className="btn btn-primary btn-sm" onClick={() => setAccountNote(false)}>
                View Cart ({cartCount})
              </Link>
              <Link to="/contact" className="btn btn-outline btn-sm" onClick={() => setAccountNote(false)}>
                Support
              </Link>
            </div>
          </div>
        )}

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="mobile-nav glass-panel">
            <NavLink to="/" end onClick={() => setMobileOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/shop?gender=Men" onClick={() => setMobileOpen(false)}>
              Men
            </NavLink>
            <NavLink to="/shop?gender=Women" onClick={() => setMobileOpen(false)}>
              Women
            </NavLink>
            <NavLink to="/shop" onClick={() => setMobileOpen(false)}>
              Collections
            </NavLink>
            <NavLink to="/about" onClick={() => setMobileOpen(false)}>
              About
            </NavLink>
            <NavLink to="/contact" onClick={() => setMobileOpen(false)}>
              Contact
            </NavLink>
          </div>
        )}
      </header>
    </>
  );
}
