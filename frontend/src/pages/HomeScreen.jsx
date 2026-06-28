import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useState, useEffect } from 'react';
import { productService } from '../services/api';

const HomePage = () => {
  const [allProducts, setAllProducts] = useState([]);

useEffect(() => {
  productService.getAll().then(data => setAllProducts(data));
}, []);
const featured = allProducts.slice(0, 4);
const onSale = allProducts.filter(p => p.akcija);
const newItems = allProducts.filter(p => p.novo);

  return (
    <div>
      {/* Hero */}
      <section style={{
        background: 'var(--brand-primary)',
        padding: '100px 0',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          background: 'radial-gradient(ellipse at 70% 50%, rgba(200,169,81,0.12) 0%, transparent 60%)',
          pointerEvents: 'none'
        }} />
        <div className="container" style={{ position: 'relative' }}>
          <div className="row align-items-center">
            <div className="col-lg-6 mb-5 mb-lg-0">
              <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: 12,
                color: 'var(--brand-accent)',
                letterSpacing: 3,
                textTransform: 'uppercase',
                marginBottom: 16,
                fontWeight: 500,
              }}>
                Premium izbor
              </div>
              <h1 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(36px, 5vw, 64px)',
                fontWeight: 700,
                color: 'white',
                lineHeight: 1.15,
                marginBottom: 24,
              }}>
                Pića iz celog{' '}
                <span style={{ color: 'var(--brand-accent)' }}>sveta</span>{' '}
                na jednom mestu
              </h1>
              <p style={{
                color: 'rgba(255,255,255,0.65)',
                fontSize: 17,
                lineHeight: 1.8,
                marginBottom: 36,
                maxWidth: 480,
              }}>
                Otkrijte bogatu ponudu alkoholnih i bezalkoholnih pića sa dostavom na svaku adresu u Srbiji. Brzo, pouzdano, pristupačno.
              </p>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <Link to="/proizvodi">
                  <button className="btn-accent" style={{ padding: '14px 32px', fontSize: 15 }}>
                    Pregledaj ponudu
                  </button>
                </Link>
                <Link to="/registracija">
                  <button className="btn-outline" style={{
                    color: 'white', borderColor: 'rgba(255,255,255,0.3)',
                    padding: '14px 32px', fontSize: 15
                  }}>
                    Napravi nalog
                  </button>
                </Link>
              </div>
            </div>
            <div className="col-lg-6" style={{ textAlign: 'center' }}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 12,
                maxWidth: 380,
                margin: '0 auto',
              }}>
                {['🍾', '🥃', '🍺', '🍷', '🥂', '🥤'].map((emoji, i) => (
                  <div key={i} style={{
                    background: 'rgba(255,255,255,0.06)',
                    borderRadius: 16,
                    padding: 24,
                    fontSize: 42,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(200,169,81,0.15)',
                    animation: `float ${2 + i * 0.3}s ease-in-out infinite alternate`,
                  }}>
                    {emoji}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <style>{`@keyframes float { from { transform: translateY(0); } to { transform: translateY(-8px); } }`}</style>
      </section>

      {/* Stats bar */}
      <section style={{ background: 'var(--brand-accent)', padding: '20px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', gap: 60, flexWrap: 'wrap' }}>
            {[
              ['500+', 'Proizvoda'],
              ['2.000+', 'Zadovoljnih kupaca'],
              ['24h', 'Dostava'],
              ['5★', 'Prosečna ocena'],
            ].map(([num, label]) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, color: 'var(--brand-primary)' }}>
                  {num}
                </div>
                <div style={{ fontSize: 13, color: 'rgba(26,26,46,0.65)', fontWeight: 500 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: '80px 0', background: 'var(--brand-surface)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 36, color: 'var(--brand-text)', marginBottom: 12 }}>
              Kategorije pića
            </h2>
            <p style={{ color: 'var(--brand-text-muted)', fontSize: 16 }}>
              Pronađite omiljeno piće po kategoriji
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 16 }}>
            {[
              ['/images/kategorije/viski.png', 'Viski', '#f5e6b8', '#8a6820'],
              ['/images/kategorije/pivo.png', 'Pivo', '#fef3cd', '#856404'],
              ['/images/kategorije/voda.png', 'Voda', '#d0e8f5', '#0a4a6e'],
              ['/images/kategorije/sampanjac.png', 'Šampanjac', '#e2f5ea', '#155724'],
              ['/images/kategorije/kafa.png', 'Kafa', '#d1ecf1', '#0c5460'],
              ['/images/kategorije/gazirani.png', 'Gazirani sokovi', '#cce5ff', '#004085'],
            ].map(([img, name, bg, color]) => (
              <Link key={name} to={`/proizvodi?kategorija=${name}`}>
                <div style={{
                  background: bg,
                  borderRadius: 'var(--radius)',
                  padding: '20px 16px 16px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  border: '1px solid transparent',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 12,
                }}>
                  <div style={{
                    width: 80, height: 80,
                    borderRadius: 12,
                    overflow: 'hidden',
                    background: 'rgba(255,255,255,0.6)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <img src={img} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{
                    fontSize: 13, fontWeight: 700, color,
                    background: 'rgba(255,255,255,0.75)',
                    padding: '4px 10px', borderRadius: 20,
                    letterSpacing: 0.3,
                  }}>{name}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Akcija */}
      {onSale.length > 0 && (
        <section style={{ padding: '80px 0', background: 'white' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40 }}>
              <div>
                <span style={{
                  display: 'inline-block', background: 'var(--brand-danger)', color: 'white',
                  fontSize: 12, fontWeight: 600, padding: '4px 12px', borderRadius: 20,
                  textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10
                }}>Akcija</span>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 32, margin: 0 }}>
                  Posebne ponude
                </h2>
              </div>
              <Link to="/proizvodi?akcija=true">
                <button className="btn-outline">Sve akcije →</button>
              </Link>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
              {onSale.map(p => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured */}
      <section style={{ padding: '80px 0', background: 'var(--brand-surface)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40 }}>
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 32, margin: 0 }}>
                Izdvajamo
              </h2>
              <p style={{ color: 'var(--brand-text-muted)', margin: '8px 0 0' }}>Najpopularniji izbor naših kupaca</p>
            </div>
            <Link to="/proizvodi">
              <button className="btn-outline">Sva pića →</button>
            </Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
            {featured.map(p => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
