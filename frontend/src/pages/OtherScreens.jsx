import { orderService } from '../services/api';
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../slices/authSlice';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { formatCena } from '../utils/mockData';

export const ProfilPage = () => {
  const dispatch = useDispatch();
  const { userInfo: user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [form, setForm] = useState({ ime: user?.ime || '', email: user?.email || '', telefon: '', adresa: '' });
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      // Mock update — čuva lokalno (bez backenda)
      await new Promise(r => setTimeout(r, 500));
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: 'var(--brand-surface)', minHeight: '80vh', padding: '48px 0' }}>
      <div className="container" style={{ maxWidth: 700 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 40 }}>
          <div style={{
            width: 80, height: 80, borderRadius: '50%',
            background: 'var(--brand-primary)', color: 'var(--brand-accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 700,
          }}>
            {user?.ime?.charAt(0)}
          </div>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', margin: 0, fontSize: 28 }}>{user?.ime}</h2>
            <p style={{ color: 'var(--brand-text-muted)', margin: '4px 0 0', fontSize: 14 }}>
              {user?.email} · {user?.role}
            </p>
          </div>
        </div>

        <div style={{ background: 'white', borderRadius: 'var(--radius)', padding: 32, boxShadow: 'var(--shadow-card)', border: '1px solid var(--brand-border)' }}>
          <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 24 }}>Lični podaci</h4>

          {saved && <Message variant="success">Podaci uspešno sačuvani!</Message>}
          {error && <Message variant="danger">{error}</Message>}

          <form onSubmit={handleSave}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Ime i prezime</label>
                <input className="form-input" value={form.ime} onChange={e => setForm({ ...form, ime: e.target.value })} />
              </div>
              <div className="col-md-6 mb-3">
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Email</label>
                <input type="email" className="form-input" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="col-md-6 mb-3">
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Telefon</label>
                <input className="form-input" placeholder="+381 ..." value={form.telefon} onChange={e => setForm({ ...form, telefon: e.target.value })} />
              </div>
              <div className="col-md-6 mb-3">
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Adresa dostave</label>
                <input className="form-input" placeholder="Ulica i broj, Grad" value={form.adresa} onChange={e => setForm({ ...form, adresa: e.target.value })} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
              {loading ? <Loader size="sm" text="Čuvanje..." /> : (
                <button type="submit" className="btn-brand">Sačuvaj promene</button>
              )}
              <Link to="/narudzbine"><button type="button" className="btn-outline">Moje narudžbine</button></Link>
            </div>
          </form>
        </div>

        <div style={{ textAlign: 'center', marginTop: 32 }}>
          <button
            onClick={() => { dispatch(logout()); navigate('/'); }}
            style={{ background: 'none', border: '1px solid var(--brand-danger)', color: 'var(--brand-danger)', borderRadius: 8, padding: '10px 24px', cursor: 'pointer', fontSize: 14 }}
          >
            🚪 Odjavi se
          </button>
        </div>
      </div>
    </div>
  );
};

export const NarudzbinePage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    orderService.getMine()
      .then(setOrders)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const statusColor = (s) => ({
    'isporučeno': { bg: '#d4edda', color: '#155724' },
    'u obradi':   { bg: '#fff3cd', color: '#856404' },
    'poslato':    { bg: '#cce5ff', color: '#004085' },
    'otkazano':   { bg: '#f8d7da', color: '#721c24' },
  }[s] || { bg: '#f8f5ef', color: '#6b6b7b' });

  return (
    <div style={{ background: 'var(--brand-surface)', minHeight: '80vh', padding: '48px 0' }}>
      <div className="container" style={{ maxWidth: 800 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, marginBottom: 8 }}>Moje narudžbine</h1>
        <p style={{ color: 'var(--brand-text-muted)', marginBottom: 32 }}>Istorija vaših kupovina</p>

        {loading && <Loader text="Učitavanje narudžbina..." />}
        {error && <Message variant="danger">{error}</Message>}

        {!loading && orders.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>📦</div>
            <h4 style={{ fontFamily: 'var(--font-display)' }}>Nemate još narudžbina</h4>
            <p style={{ color: 'var(--brand-text-muted)', marginBottom: 24 }}>Istražite naše pića!</p>
            <Link to="/proizvodi"><button className="btn-brand">Pogledaj ponudu</button></Link>
          </div>
        )}

        {orders.map(o => {
          const sc = statusColor(o.status);
          return (
            <div key={o._id} style={{
              background: 'white', borderRadius: 'var(--radius)', padding: '24px 28px',
              marginBottom: 16, boxShadow: 'var(--shadow-card)', border: '1px solid var(--brand-border)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <div style={{ fontFamily: 'monospace', fontSize: 14, color: 'var(--brand-text-muted)', marginBottom: 6 }}>{o._id}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700 }}>
                    {formatCena(o.ukupno)} RSD
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--brand-text-muted)', marginTop: 4 }}>
                    {o.createdAt ? o.createdAt.split('T')[0] : ''} · {o.adresa || 'Dostava'}
                  </div>
                </div>
                <span style={{ padding: '6px 16px', borderRadius: 20, fontSize: 13, fontWeight: 600, background: sc.bg, color: sc.color }}>
                  {o.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const ONamaPage = () => (
  <div>
    <div style={{ background: 'var(--brand-primary)', padding: '80px 0' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 48, color: 'var(--brand-accent)', marginBottom: 16 }}>O nama</h1>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 18, maxWidth: 600, margin: '0 auto' }}>
          Vaš pouzdani partner za premium pića od 2020. godine
        </p>
      </div>
    </div>
    <div className="container" style={{ padding: '80px 12px' }}>
      <div className="row mb-5 align-items-center">
        <div className="col-md-6 mb-4">
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 36, marginBottom: 20 }}>Naša misija</h2>
          <p style={{ color: 'var(--brand-text-muted)', lineHeight: 1.9, fontSize: 16 }}>
            Diskont Pića je osnovan sa jednostavnom misijom: doneti bogat izbor alkoholnih i bezalkoholnih pića direktno do svakog doma u Srbiji.
          </p>
          <p style={{ color: 'var(--brand-text-muted)', lineHeight: 1.9, fontSize: 16 }}>
            Verujemo da svaki ljubitelj dobrih pića zaslužuje pristup vrhunskoj ponudi, bez ograničenja lokalnih radnji i sa udobnošću modernog online kupovanja.
          </p>
        </div>
        <div className="col-md-6">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {[['2020','Godina osnivanja'],['500+','Vrsta pića'],['5.000+','Zadovoljnih kupaca'],['48h','Max. rok dostave']].map(([val,label]) => (
              <div key={label} style={{ background: 'var(--brand-primary)', borderRadius: 'var(--radius)', padding: '28px 24px', textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--brand-accent)', fontWeight: 700 }}>{val}</div>
                <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: 13, marginTop: 6 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ background: 'var(--brand-surface)', borderRadius: 'var(--radius)', padding: '48px', textAlign: 'center' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 28, marginBottom: 32 }}>Kontaktirajte nas</h3>
        <div className="row justify-content-center">
          {[
            ['📍','Adresa','Bulevar oslobođenja 123, Novi Sad'],
            ['📞','Telefon','+381 21 123-456'],
            ['✉️','Email','info@diskontpica.rs'],
            ['🕐','Radno vreme','Pon–Sub: 08:00–20:00'],
          ].map(([icon,label,val]) => (
            <div key={label} className="col-md-3 col-sm-6 mb-4">
              <div style={{ fontSize: 36, marginBottom: 10 }}>{icon}</div>
              <div style={{ fontWeight: 600, marginBottom: 6, fontSize: 14 }}>{label}</div>
              <div style={{ color: 'var(--brand-text-muted)', fontSize: 14 }}>{val}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);
