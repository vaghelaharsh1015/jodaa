import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Cpu, Layers } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="container" style={{ paddingTop: 'calc(var(--nav-height) + 3rem)', paddingBottom: '4rem' }}>
      <section style={{ maxWidth: '820px', marginBottom: '3.5rem' }}>
        <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.14em', fontWeight: 600 }}>
          BRAND ORIGIN · જોડા
        </span>
        <h1 className="font-display" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)', lineHeight: 1.05, marginTop: '0.5rem', marginBottom: '1.25rem' }}>
          ROOTED IN CRAFT. ENGINEERED FOR VELOCITY.
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          JODAX draws its name and soul from the Gujarati word <strong>“જોડા” (Joda)</strong> — meaning a pair of shoes crafted with intention, balance, and permanence. We reimagine heritage footwear proportions through computational 3D design, nitrogen-infused cushioning, and modular anatomical construction.
        </p>
      </section>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3.5rem' }}>
        <div className="glass-panel" style={{ padding: '1.75rem', borderRadius: 'var(--radius-lg)' }}>
          <Layers size={24} color="var(--accent)" />
          <h3 className="font-display" style={{ marginTop: '0.9rem', marginBottom: '0.45rem', fontSize: '1.15rem' }}>
            7-Layer Modular Anatomy
          </h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Every JODAX silhouette is architected from seven distinct, inspectable components—from Hex-Grip outsoles to Kevlar-core speed lacing.
          </p>
        </div>

        <div className="glass-panel" style={{ padding: '1.75rem', borderRadius: 'var(--radius-lg)' }}>
          <Cpu size={24} color="var(--accent)" />
          <h3 className="font-display" style={{ marginTop: '0.9rem', marginBottom: '0.45rem', fontSize: '1.15rem' }}>
            Real-Time 3D Transparency
          </h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Explore every stitch, bevel, and air chamber in interactive 3D before you step in. Zero guesswork, pure material clarity.
          </p>
        </div>

        <div className="glass-panel" style={{ padding: '1.75rem', borderRadius: 'var(--radius-lg)' }}>
          <Compass size={24} color="var(--accent)" />
          <h3 className="font-display" style={{ marginTop: '0.9rem', marginBottom: '0.45rem', fontSize: '1.15rem' }}>
            Step Into Your Style
          </h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Built for urban runners, court athletes, and minimalist collectors who demand form and function in equal measure.
          </p>
        </div>
      </section>

      <Link to="/shop" className="btn btn-primary">
        <span>EXPLORE THE COLLECTION</span>
        <ArrowRight size={16} />
      </Link>
    </main>
  );
}
