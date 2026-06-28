import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer style={{ background: 'var(--brand-primary)', color: 'white', padding: '60px 0 30px' }}>
    <div className="container">
      <div className="row mb-5">
        <div className="col-md-4 mb-4">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <img src="/images/logo.png" alt="Diskont Pića logo" style={{ width: 40, height: 40, objectFit: 'contain' }} />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--brand-accent)', fontWeight: 700 }}>
                Diskont Pića
              </div>
            </div>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, lineHeight: 1.8 }}>
            Vaš pouzdani partner za premium pića. Dostavljamo na celu teritoriju Srbije direktno do vaše adrese.
          </p>
        </div>
        <div className="col-md-2 mb-4">
          <h6 style={{ color: 'var(--brand-accent)', marginBottom: 16, fontFamily: 'var(--font-body)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, fontSize: 12 }}>
            Navigacija
          </h6>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[['/', 'Početna'], ['/proizvodi', 'Pića'], ['/o-nama', 'O nama']].map(([to, label]) => (
              <Link key={to} to={to} style={{ color: 'rgba(255,255,255,0.65)', fontSize: 14, transition: 'color 0.2s' }}>
                {label}
              </Link>
            ))}
          </div>
        </div>
        <div className="col-md-3 mb-4">
          <h6 style={{ color: 'var(--brand-accent)', marginBottom: 16, fontFamily: 'var(--font-body)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, fontSize: 12 }}>
            Kategorije
          </h6>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {['Viski', 'Pivo', 'Votka', 'Gazirani sokovi', 'Kafa', 'Voda'].map(k => (
              <Link key={k} to={`/proizvodi?kategorija=${k}`} style={{ color: 'rgba(255,255,255,0.65)', fontSize: 14 }}>
                {k}
              </Link>
            ))}
          </div>
        </div>
        <div className="col-md-3 mb-4">
          <h6 style={{ color: 'var(--brand-accent)', marginBottom: 16, fontFamily: 'var(--font-body)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, fontSize: 12 }}>
            Kontakt
          </h6>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              ['📍', 'Bulevar oslobođenja 175, Novi Sad'],
              ['📞', '+381 21 459-182'],
              ['✉️', 'info@diskontpica.rs'],
              ['🕐', 'Pon–Sub: 08:00–20:00'],
            ].map(([icon, text]) => (
              <div key={text} style={{ display: 'flex', gap: 8, color: 'rgba(255,255,255,0.65)', fontSize: 14 }}>
                <span>{icon}</span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, margin: 0 }}>
          © 2024 Diskont Pića | Nemanja Jančić IT-33/2024 | FTN Novi Sad
        </p>

      </div>
    </div>
  </footer>
);

export default Footer;