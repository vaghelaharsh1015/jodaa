import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="font-display">JODAX</span>
            <span className="footer-guj">જોડા</span>
          </div>
          <p className="footer-tagline">
            STEP INTO YOUR STYLE. Futuristic footwear engineered from the Gujarati craft spirit of જોડા.
          </p>
        </div>

        <div className="footer-col">
          <h4>COLLECTIONS</h4>
          <Link to="/shop">All Sneakers</Link>
          <Link to="/shop?gender=Men">Men</Link>
          <Link to="/shop?gender=Women">Women</Link>
          <Link to="/shop?category=Carbon">Carbon Series</Link>
        </div>

        <div className="footer-col">
          <h4>EXPERIENCE</h4>
          <Link to="/">3D Studio</Link>
          <Link to="/about">Our Story</Link>
          <Link to="/contact">Contact Lab</Link>
          <Link to="/cart">Shopping Bag</Link>
        </div>

        <div className="footer-col">
          <h4>ARCHITECTURE</h4>
          <span className="font-mono footer-tech">React + Three.js + R3F</span>
          <span className="font-mono footer-tech">GSAP + Framer Motion</span>
          <span className="font-mono footer-tech">API-Ready Service Layer</span>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} JODAX FOOTWEAR LAB. ALL RIGHTS RESERVED.</span>
        <span className="font-mono">JDX-WEB-3D v1.0</span>
      </div>
    </footer>
  );
}
