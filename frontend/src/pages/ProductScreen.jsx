import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { productService } from '../services/api';
import { formatCena } from '../utils/mockData';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../slices/cartSlice';

const DRINK_ICONS = {
  'Viski': '🥃', 'Pivo': '🍺', 'Gazirani sokovi': '🥤', 'Liker': '🍷',
  'Kafa': '☕', 'Energetska pića': '⚡', 'Sokovi': '🍊', 'Votka': '🍸',
  'Sokovi u prahu': '🍋', 'Šampanjac': '🥂', 'Voda': '💧',
};

const ProizvodPage = () => {
  const { id } = useParams();
  
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);
  const isLoggedIn = () => !!userInfo;
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);

 const [product, setProduct] = useState(null);
const [related, setRelated] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  setLoading(true);
  productService.getById(id)
    .then(data => {
      setProduct(data);
      return productService.getAll({ kategorija: data.kategorija });
    })
    .then(all => {
      setRelated(all.filter(p => p._id !== id).slice(0, 3));
    })
    .finally(() => setLoading(false));
}, [id]);

if (loading) return <div style={{ textAlign: 'center', padding: 80 }}>Učitavanje...</div>;

if (!product) return (
  <div style={{ textAlign: 'center', padding: 80 }}>
    <h2>Proizvod nije pronađen</h2>
    <Link to="/proizvodi"><button className="btn-brand">Nazad na ponudu</button></Link>
  </div>
);

  const icon = DRINK_ICONS[product.kategorija] || '🍶';
  const discountedPrice = product.akcija
    ? Math.round(product.cena * (1 - product.popust / 100))
    : product.cena;


  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) dispatch(addToCart(product));
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ background: 'var(--brand-surface)', borderBottom: '1px solid var(--brand-border)', padding: '14px 0' }}>
        <div className="container">
          <div style={{ fontSize: 13, color: 'var(--brand-text-muted)', display: 'flex', gap: 8, alignItems: 'center' }}>
            <Link to="/" style={{ color: 'var(--brand-accent)' }}>Početna</Link>
            <span>›</span>
            <Link to="/proizvodi" style={{ color: 'var(--brand-accent)' }}>Pića</Link>
            <span>›</span>
            <span>{product.naziv}</span>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '48px 12px' }}>
        <div className="row">
          {/* Image */}
          <div className="col-lg-5 mb-5 mb-lg-0">
            <div style={{
              background: 'linear-gradient(135deg, #f8f5ef 0%, #ede8dc 100%)',
              borderRadius: 'var(--radius)',
              padding: 40,
              textAlign: 'center',
              fontSize: 160,
              border: '1px solid var(--brand-border)',
              position: 'relative',
              minHeight: 380,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              {product.slika
                ? <img src={product.slika} alt={product.naziv} style={{ maxHeight: 300, maxWidth: '100%', objectFit: 'contain' }} />
                : icon
              }
              <div style={{ position: 'absolute', top: 16, left: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {product.novo && <span className="badge-category badge-novo">Novo</span>}
                {product.akcija && <span className="badge-category badge-akcija">-{product.popust}%</span>}
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="col-lg-7">
            <div style={{ marginBottom: 8 }}>
              <span className={`badge-category ${product.tip === 'alkohol' ? 'badge-alkohol' : 'badge-bezalkohol'}`}>
                {product.kategorija}
              </span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, margin: '12px 0 8px' }}>
              {product.naziv}
            </h1>
            <p style={{ color: 'var(--brand-text-muted)', fontSize: 15, marginBottom: 20 }}>
              Zapremina: <strong>{product.zapremina}</strong>
            </p>

            {/* Price */}
            <div style={{
              background: 'var(--brand-surface)',
              borderRadius: 'var(--radius)',
              padding: '20px 24px',
              marginBottom: 28,
              border: '1px solid var(--brand-border)'
            }}>
              {product.akcija ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div>
                    <div style={{ fontSize: 13, color: 'var(--brand-text-muted)', textDecoration: 'line-through' }}>
                      {formatCena(product.cena)} RSD
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, color: 'var(--brand-danger)' }}>
                      {formatCena(discountedPrice)} RSD
                    </div>
                  </div>
                  <span style={{ background: 'var(--brand-danger)', color: 'white', fontSize: 20, fontWeight: 700, padding: '6px 14px', borderRadius: 8 }}>
                    -{product.popust}%
                  </span>
                </div>
              ) : (
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, color: 'var(--brand-text)' }}>
                  {formatCena(product.cena)} RSD
                </div>
              )}
            </div>

            <p style={{ fontSize: 15, color: 'var(--brand-text-muted)', lineHeight: 1.8, marginBottom: 28 }}>
              {product.opis}
            </p>

            {/* Availability */}
            <div style={{ marginBottom: 24 }}>
              {product.na_stanju > 0 ? (
                <span style={{ color: 'var(--brand-success)', fontWeight: 600, fontSize: 14 }}>
                  ✓ Na lageru ({product.na_stanju} kom)
                </span>
              ) : (
                <span style={{ color: 'var(--brand-danger)', fontWeight: 600, fontSize: 14 }}>
                  ✗ Nema na lageru
                </span>
              )}
            </div>

            {isLoggedIn() ? (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                  <label style={{ fontSize: 14, fontWeight: 500 }}>Količina:</label>
                  <div className="quantity-control">
                    <button className="quantity-btn" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                    <span className="quantity-display">{qty}</span>
                    <button className="quantity-btn" onClick={() => setQty(q => Math.min(product.na_stanju, q + 1))}>+</button>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <button
                    className="btn-brand"
                    style={{ flex: 1, padding: '14px 24px', fontSize: 15 }}
                    onClick={handleAddToCart}
                    disabled={product.na_stanju === 0}
                  >
                    🛒 Dodaj u korpu
                  </button>
                  <button
                    className="btn-accent"
                    style={{ flex: 1, padding: '14px 24px', fontSize: 15 }}
                    onClick={() => { handleAddToCart(); navigate('/korpa'); }}
                    disabled={product.na_stanju === 0}
                  >
                    Kupi odmah →
                  </button>
                </div>
              </div>
            ) : (
              <div style={{
                background: '#f8f5ef',
                border: '1px solid var(--brand-border)',
                borderRadius: 'var(--radius)',
                padding: '20px 24px',
                textAlign: 'center'
              }}>
                <p style={{ margin: '0 0 14px', fontSize: 15, color: 'var(--brand-text-muted)' }}>
                  Prijavite se da biste mogli da kupite ovaj proizvod
                </p>
                <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
                  <Link to="/prijava"><button className="btn-brand">Prijava</button></Link>
                  <Link to="/registracija"><button className="btn-outline">Registracija</button></Link>
                </div>
              </div>
            )}

            {/* Info tags */}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 24 }}>
              {['🚚 Besplatna dostava 5.000+ RSD', '🔒 Sigurna kupovina', '↩ Povrat 14 dana'].map(tag => (
                <span key={tag} style={{
                  background: 'var(--brand-surface)',
                  border: '1px solid var(--brand-border)',
                  borderRadius: 20,
                  padding: '5px 14px',
                  fontSize: 12,
                  color: 'var(--brand-text-muted)',
                  fontWeight: 500
                }}>{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div style={{ marginTop: 80 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 28, marginBottom: 32 }}>
              Slični proizvodi
            </h3>
            <div className="row">
              {related.map(p => (
                <div key={p._id} className="col-md-4 mb-4">
                  <div className="card-drink">
                    <div style={{ padding: 24, textAlign: 'center', fontSize: 64, background: '#f8f5ef' }}>
                      {p.slika ? <img src={p.slika} alt={p.naziv} style={{ height: 60, width: 'auto', objectFit: 'contain' }} /> : (DRINK_ICONS[p.kategorija] || '🍶')}
                    </div>
                    <div style={{ padding: '16px 20px' }}>
                      <h5 style={{ fontFamily: 'var(--font-display)', fontSize: 16, marginBottom: 8 }}>{p.naziv}</h5>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18 }}>
                          {formatCena(p.cena)} RSD
                        </span>
                        <Link to={`/proizvodi/${p._id}`}>
                          <button className="btn-outline" style={{ fontSize: 12, padding: '6px 14px' }}>Detalji</button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProizvodPage;