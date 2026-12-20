import React, { useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: 'Sizing & Fit', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="container" style={{ paddingTop: 'calc(var(--nav-height) + 3rem)', paddingBottom: '4rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem', alignItems: 'start' }}>
        <div>
          <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.14em', fontWeight: 600 }}>
            JODAX STUDIO SUPPORT
          </span>
          <h1 className="font-display" style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)', marginTop: '0.4rem', marginBottom: '1rem' }}>
            CONNECT WITH OUR LAB
          </h1>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '1.75rem', maxWidth: '420px' }}>
            Questions about sizing, custom color editions, or upcoming drops? Reach out to the JODAX Footwear Lab team.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <Mail size={17} color="var(--accent)" />
              <span>studio@jodaxfootwear.com</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <MapPin size={17} color="var(--accent)" />
              <span>Ahmedabad Design District · Global Dispatch</span>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="glass-panel"
          style={{ padding: '1.75rem', borderRadius: 'var(--radius-lg)', display: 'flex', flexDirection: 'column', gap: '1rem' }}
        >
          {submitted ? (
            <div style={{ padding: '1.5rem 0', textAlign: 'center' }}>
              <h3 className="font-display" style={{ marginBottom: '0.5rem' }}>Inquiry Logged</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                Your message has been prepared for the JODAX Studio team.
              </p>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: '', email: '', subject: 'Sizing & Fit', message: '' });
                }}
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <>
              <div>
                <label className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
                  FULL NAME
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Aarav Patel"
                  style={{ width: '100%', padding: '0.7rem 0.9rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}
                />
              </div>

              <div>
                <label className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
                  EMAIL ADDRESS
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="aarav@example.com"
                  style={{ width: '100%', padding: '0.7rem 0.9rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}
                />
              </div>

              <div>
                <label className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
                  TOPIC
                </label>
                <select
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  style={{ width: '100%', padding: '0.7rem 0.9rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}
                >
                  <option>Sizing & Fit</option>
                  <option>Custom Edition</option>
                  <option>Order & Shipping</option>
                  <option>Press & Partnerships</option>
                </select>
              </div>

              <div>
                <label className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
                  MESSAGE
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can our footwear specialists assist?"
                  style={{ width: '100%', padding: '0.7rem 0.9rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)', resize: 'vertical' }}
                />
              </div>

              <button type="submit" className="btn btn-primary">
                <Send size={15} />
                <span>SEND MESSAGE</span>
              </button>
            </>
          )}
        </form>
      </div>
    </main>
  );
}
