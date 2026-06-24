import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { productService } from '../services/api';
import { KATEGORIJE } from '../utils/mockData';

const ProizvodiPage = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);

  const [search, setSearch] = useState('');
  const [kategorija, setKategorija] = useState(params.get('kategorija') || 'Sve');
  const [tip, setTip] = useState('svi');
  const [sortBy, setSortBy] = useState('naziv');
  const [showAkcija, setShowAkcija] = useState(params.get('akcija') === 'true');
  const [maxCena, setMaxCena] = useState(10000);
  const [products, setProducts] = useState([]);

  useEffect(() => {
  productService.getAll().then(data => setProducts(data));
}, []);

  useEffect(() => {
    const k = params.get('kategorija');
    const a = params.get('akcija');
    if (k) setKategorija(k);
    if (a === 'true') setShowAkcija(true);
  }, [location.search]);

const filtered = products
    .filter(p => {
      if (search && !p.naziv.toLowerCase().includes(search.toLowerCase()) &&
          !p.kategorija.toLowerCase().includes(search.toLowerCase())) return false;
      if (kategorija !== 'Sve' && p.kategorija !== kategorija) return false;
      if (tip !== 'svi' && p.tip !== tip) return false;
      if (showAkcija && !p.akcija) return false;
      if (p.cena > maxCena) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'naziv') return a.naziv.localeCompare(b.naziv);
      if (sortBy === 'cena_asc') return a.cena - b.cena;
      if (sortBy === 'cena_desc') return b.cena - a.cena;
      return 0;
    });

  return (
    <div>
      {/* Hero */}
      <div style={{ background: 'var(--brand-primary)', padding: '48px 0' }}>
        <div className="container">
          <h1 style={{ fontFamily: 'var(--font-display)', color: 'var(--brand-accent)', margin: 0, fontSize: 40 }}>
            Naša ponuda pića
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.65)', margin: '10px 0 24px', fontSize: 16 }}>
            {products.length} proizvoda • Besplatna dostava za narudžbine preko 5.000 RSD
          </p>
          {/* Search */}
          <div style={{ position: 'relative', maxWidth: 480 }}>
            <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 18 }}>🔍</span>
            <input
              className="form-input"
              placeholder="Pretraži pića..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ paddingLeft: 44, fontSize: 15, height: 48 }}
            />
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '32px 12px' }}>
        <div className="row">
          {/* Sidebar */}
          <div className="col-lg-3 mb-4">
            <div className="sidebar-filter">
              <h5 style={{ fontFamily: 'var(--font-display)', marginBottom: 20, fontSize: 18 }}>
                Filteri
              </h5>

              {/* Vrsta */}
              <div style={{ marginBottom: 24 }}>
                <label style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--brand-text-muted)', display: 'block', marginBottom: 10 }}>
                  Vrsta pića
                </label>
                {[['svi', 'Sva pića'], ['alkohol', 'Alkoholna'], ['bezalkohol', 'Bezalkoholna']].map(([val, label]) => (
                  <label key={val} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8, cursor: 'pointer', fontSize: 14 }}>
                    <input type="radio" name="tip" value={val} checked={tip === val} onChange={() => setTip(val)} />
                    {label}
                  </label>
                ))}
              </div>

              {/* Kategorija */}
              <div style={{ marginBottom: 24 }}>
                <label style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--brand-text-muted)', display: 'block', marginBottom: 10 }}>
                  Kategorija
                </label>
                <select
                  className="form-input"
                  value={kategorija}
                  onChange={e => setKategorija(e.target.value)}
                  style={{ fontSize: 14 }}
                >
                  {KATEGORIJE.map(k => (
                    <option key={k} value={k}>{k}</option>
                  ))}
                </select>
              </div>

              {/* Cena */}
              <div style={{ marginBottom: 24 }}>
                <label style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--brand-text-muted)', display: 'block', marginBottom: 10 }}>
                  Maks. cena: <strong>{maxCena.toLocaleString()} RSD</strong>
                </label>
                <input
                  type="range"
                  min={100}
                  max={10000}
                  step={100}
                  value={maxCena}
                  onChange={e => setMaxCena(+e.target.value)}
                  style={{ width: '100%', accentColor: 'var(--brand-accent)' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--brand-text-muted)', marginTop: 4 }}>
                  <span>100 RSD</span>
                  <span>10.000 RSD</span>
                </div>
              </div>

              {/* Akcija */}
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: 14, marginBottom: 20 }}>
                <input type="checkbox" checked={showAkcija} onChange={e => setShowAkcija(e.target.checked)} />
                <span>Samo na akciji</span>
              </label>

              <button
                className="btn-outline"
                style={{ width: '100%', marginTop: 4 }}
                onClick={() => {
                  setSearch(''); setKategorija('Sve'); setTip('svi');
                  setMaxCena(10000); setShowAkcija(false);
                }}
              >
                Resetuj filtere
              </button>
            </div>
          </div>

          {/* Products grid */}
          <div className="col-lg-9">
            {/* Toolbar */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
              <span style={{ color: 'var(--brand-text-muted)', fontSize: 14 }}>
                Pronađeno <strong style={{ color: 'var(--brand-text)' }}>{filtered.length}</strong> proizvoda
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <label style={{ fontSize: 13, color: 'var(--brand-text-muted)' }}>Sortiraj:</label>
                <select
                  className="form-input"
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  style={{ width: 'auto', fontSize: 13, padding: '7px 12px' }}
                >
                  <option value="naziv">Po nazivu</option>
                  <option value="cena_asc">Cena: rastuće</option>
                  <option value="cena_desc">Cena: opadajuće</option>
                </select>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '80px 20px' }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>🔍</div>
                <h4 style={{ fontFamily: 'var(--font-display)', color: 'var(--brand-text-muted)' }}>
                  Nema rezultata
                </h4>
                <p style={{ color: 'var(--brand-text-muted)', fontSize: 15 }}>
                  Pokušajte sa drugačijim filterima ili pretragom
                </p>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
                {filtered.map(p => (
                  <ProductCard key={p._id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProizvodiPage;
