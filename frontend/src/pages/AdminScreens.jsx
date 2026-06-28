import React, { useState, useEffect } from 'react';
import { Link, useNavigate, Outlet, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../slices/authSlice';
import { formatCena, KATEGORIJE } from '../utils/mockData';
import { productService, orderService, userService } from '../services/api';

const AdminSidebar = () => {
  const dispatch = useDispatch();
  const { userInfo: user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const location = useLocation();

  const links = [
    ['/admin', '📊', 'Dashboard'],
    ['/admin/proizvodi', '🍶', 'Proizvodi'],
    ['/admin/narudzbine', '📦', 'Narudžbine'],
    ['/admin/korisnici', '👥', 'Korisnici'],
  ];

  const isActive = (path) => path === '/admin'
    ? location.pathname === '/admin'
    : location.pathname.startsWith(path);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <div className="admin-sidebar">
      {/* Logo */}
      <div style={{ padding: '24px 20px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img src="/images/logo.png" alt="logo" style={{ width: 38, height: 38, objectFit: 'contain' }} />
          <div>
            <div style={{ fontFamily: 'var(--font-display)', color: 'var(--brand-accent)', fontSize: 16, fontWeight: 700 }}>
              Diskont Pića
            </div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', letterSpacing: 2, textTransform: 'uppercase' }}>
              Admin Panel
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: '16px 0' }}>
        {links.map(([to, icon, label]) => (
          <Link key={to} to={to} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '12px 20px', fontSize: 14, fontWeight: 500,
            color: isActive(to) ? 'var(--brand-accent)' : 'rgba(255,255,255,0.7)',
            background: isActive(to) ? 'rgba(200,169,81,0.1)' : 'transparent',
            borderLeft: isActive(to) ? '3px solid var(--brand-accent)' : '3px solid transparent',
            transition: 'all 0.2s'
          }}>
            <span>{icon}</span>
            {label}
          </Link>
        ))}
      </nav>

      {/* Bottom */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', marginBottom: 10 }}>
          {user?.ime}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Link to="/" style={{ flex: 1 }}>
            <button style={{ width: '100%', background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.7)', border: 'none', borderRadius: 6, padding: '7px', fontSize: 12, cursor: 'pointer' }}>
              🏠 Početna
            </button>
          </Link>
          <button onClick={handleLogout} style={{ flex: 1, background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.7)', border: 'none', borderRadius: 6, padding: '7px', fontSize: 12, cursor: 'pointer' }}>
            🚪 Odjava
          </button>
        </div>
      </div>
    </div>
  );
};

export const AdminLayout = () => {
  return (
    <div style={{ display: 'flex' }}>
      <AdminSidebar />
      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  );
};

export const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    productService.getAll().then(setProducts);
    orderService.getAll().then(setOrders);
    userService.getAll().then(setUsers);
  }, []);

  const totalRevenue = orders.reduce((s, o) => s + o.ukupno, 0);

  const stats = [
    ['📦', 'Ukupno narudžbina', orders.length, '↑ 12% ovaj mesec'],
    ['🍶', 'Proizvoda u ponudi', products.length, `${products.filter(p => p.na_stanju < 10).length} na izlasku`],
    ['👥', 'Registrovanih korisnika', users.length, '↑ 3 novi'],
    ['💰', 'Ukupan prihod', `${formatCena(totalRevenue)} RSD`, 'Svi periodi'],
  ];

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 32, marginBottom: 8 }}>Dashboard</h1>
      <p style={{ color: 'var(--brand-text-muted)', marginBottom: 32 }}>Pregled sistema</p>

      <div className="row mb-4">
        {stats.map(([icon, label, value, sub]) => (
          <div key={label} className="col-sm-6 col-xl-3 mb-3">
            <div className="stat-card">
              <div style={{ fontSize: 28, marginBottom: 12 }}>{icon}</div>
              <div style={{ fontSize: 12, color: 'var(--brand-text-muted)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6 }}>{label}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700 }}>{value}</div>
              <div style={{ fontSize: 12, color: 'var(--brand-text-muted)', marginTop: 6 }}>{sub}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="row">
        <div className="col-lg-7 mb-4">
          <div style={{ background: 'white', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-card)', border: '1px solid var(--brand-border)', padding: '24px' }}>
            <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 20 }}>Poslednje narudžbine</h4>
            <table className="table-admin">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Korisnik</th>
                  <th>Iznos</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o._id}>
                    <td style={{ fontFamily: 'monospace', fontSize: 13 }}>{o._id}</td>
                    {o.korisnik?.ime || o.korisnik}
                    <td style={{ fontWeight: 600 }}>{formatCena(o.ukupno)} RSD</td>
                    <td>
                      <span style={{
                        padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 500,
                        background: o.status === 'isporučeno' ? '#d4edda' : o.status === 'otkazano' ? '#f8d7da' : '#fff3cd',
                        color: o.status === 'isporučeno' ? '#155724' : o.status === 'otkazano' ? '#721c24' : '#856404',
                      }}>
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="col-lg-5 mb-4">
          <div style={{ background: 'white', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-card)', border: '1px solid var(--brand-border)', padding: '24px' }}>
            <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 20 }}>Brze akcije</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                ['/admin/proizvodi', '➕ Dodaj novi proizvod'],
                ['/admin/narudzbine', '📋 Pregled narudžbina'],
                ['/admin/korisnici', '👤 Upravljaj korisnicima'],
              ].map(([to, label]) => (
                <Link key={to} to={to}>
                  <button className="btn-outline" style={{ width: '100%', textAlign: 'left', padding: '12px 18px' }}>
                    {label}
                  </button>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const AdminProizvodi = () => {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ naziv: '', kategorija: 'Viski', tip: 'domace', cena: '', na_stanju: '', zapremina: '', opis: '' });
  const [search, setSearch] = useState('');

  useEffect(() => {
    productService.getAll().then(data => setProducts(data));
  }, []);

  const filtered = products.filter(p => p.naziv.toLowerCase().includes(search.toLowerCase()));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, cena: +form.cena, na_stanju: +form.na_stanju };
    if (editing) {
      const updated = await productService.update(editing, payload);
      setProducts(prev => prev.map(p => p._id === editing ? updated : p));
    } else {
      const created = await productService.create(payload);
      setProducts(prev => [...prev, created]);
    }
    setShowForm(false);
    setEditing(null);
    setForm({ naziv: '', kategorija: 'Viski', tip: 'domace', cena: '', na_stanju: '', zapremina: '', opis: '' });
  };

  const handleEdit = (p) => {
    setEditing(p._id);
    setForm({ naziv: p.naziv, kategorija: p.kategorija, tip: p.tip, cena: p.cena, na_stanju: p.na_stanju, zapremina: p.zapremina, opis: p.opis });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Da li ste sigurni da želite da obrišete ovaj proizvod?')) {
      await productService.delete(id);
      setProducts(prev => prev.filter(p => p._id !== id));
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 32, margin: 0 }}>Proizvodi</h1>
          <p style={{ color: 'var(--brand-text-muted)', margin: '6px 0 0' }}>{products.length} proizvoda u ponudi</p>
        </div>
        <button className="btn-accent" style={{ padding: '12px 24px' }} onClick={() => { setShowForm(true); setEditing(null); }}>
          + Dodaj proizvod
        </button>
      </div>

      {/* Search */}
      <div style={{ marginBottom: 20 }}>
        <input
          className="form-input"
          placeholder="Pretraži proizvode..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ maxWidth: 360 }}
        />
      </div>

      {/* Form */}
      {showForm && (
        <div style={{ background: 'white', borderRadius: 'var(--radius)', padding: '28px', marginBottom: 28, boxShadow: 'var(--shadow-card)', border: '2px solid var(--brand-accent)' }}>
          <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 24 }}>
            {editing ? 'Izmeni proizvod' : 'Novi proizvod'}
          </h4>
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Naziv *</label>
                <input className="form-input" value={form.naziv} onChange={e => setForm({ ...form, naziv: e.target.value })} required />
              </div>
              <div className="col-md-3 mb-3">
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Kategorija</label>
                <select className="form-input" value={form.kategorija} onChange={e => setForm({ ...form, kategorija: e.target.value })}>
                  {KATEGORIJE.filter(k => k !== 'Sve').map(k => <option key={k}>{k}</option>)}
                </select>
              </div>
              <div className="col-md-3 mb-3">
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Tip</label>
                <select className="form-input" value={form.tip} onChange={e => setForm({ ...form, tip: e.target.value })}>
                  <option value="domace">Domaće</option>
                  <option value="strano">Strano</option>
                </select>
              </div>
              <div className="col-md-3 mb-3">
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Cena (RSD) *</label>
                <input type="number" className="form-input" value={form.cena} onChange={e => setForm({ ...form, cena: e.target.value })} required />
              </div>
              <div className="col-md-3 mb-3">
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Količina *</label>
                <input type="number" className="form-input" value={form.na_stanju} onChange={e => setForm({ ...form, na_stanju: e.target.value })} required />
              </div>
              <div className="col-md-3 mb-3">
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Zapremina</label>
                <input className="form-input" placeholder="0.7L" value={form.zapremina} onChange={e => setForm({ ...form, zapremina: e.target.value })} />
              </div>
              <div className="col-12 mb-3">
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Opis</label>
                <textarea className="form-input" rows={3} value={form.opis} onChange={e => setForm({ ...form, opis: e.target.value })} style={{ resize: 'none' }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="submit" className="btn-brand">{editing ? 'Sačuvaj izmene' : 'Dodaj proizvod'}</button>
              <button type="button" className="btn-outline" onClick={() => setShowForm(false)}>Otkaži</button>
            </div>
          </form>
        </div>
      )}

      {/* Table */}
      <div style={{ background: 'white', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-card)', border: '1px solid var(--brand-border)', overflow: 'auto' }}>
        <table className="table-admin">
          <thead>
            <tr>
              <th>Naziv</th>
              <th>Kategorija</th>
              <th>Cena</th>
              <th>Lager</th>
              <th>Tip</th>
              <th>Status</th>
              <th>Akcije</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p._id}>
                <td style={{ fontWeight: 500 }}>{p.naziv}</td>
                <td style={{ fontSize: 13, color: 'var(--brand-text-muted)' }}>{p.kategorija} · {p.zapremina}</td>
                <td style={{ fontWeight: 600 }}>{formatCena(p.cena)} RSD</td>
                <td>
                  <span style={{
                    color: p.na_stanju < 10 ? '#e67e22' : 'var(--brand-success)',
                    fontWeight: p.na_stanju < 10 ? 600 : 400
                  }}>
                    {p.na_stanju} kom
                  </span>
                </td>
                <td>
                  <span className={`badge-category ${p.tip === 'strano' ? 'badge-alkohol' : 'badge-bezalkohol'}`}>
                    {p.tip}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {p.novo && <span className="badge-category badge-novo">Novo</span>}
                    {p.akcija && <span className="badge-category badge-akcija">Akcija</span>}
                  </div>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button onClick={() => handleEdit(p)} style={{ background: 'var(--brand-surface)', border: '1px solid var(--brand-border)', borderRadius: 6, padding: '5px 12px', cursor: 'pointer', fontSize: 12 }}>
                      ✏️ Izmeni
                    </button>
                    <button onClick={() => handleDelete(p._id)} style={{ background: '#fee', border: '1px solid #fcc', borderRadius: 6, padding: '5px 12px', cursor: 'pointer', fontSize: 12, color: 'var(--brand-danger)' }}>
                      🗑 Briši
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const AdminNarudzbine = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    orderService.getAll().then(setOrders);
  }, []);

  const statusOptions = ['u obradi', 'poslato', 'isporučeno', 'otkazano'];

  const handleStatusChange = async (id, status) => {
    await orderService.updateStatus(id, status);
    setOrders(prev => prev.map(o => o._id === id ? { ...o, status } : o));
  };

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 32, marginBottom: 8 }}>Narudžbine</h1>
      <p style={{ color: 'var(--brand-text-muted)', marginBottom: 32 }}>{orders.length} narudžbina ukupno</p>

      <div style={{ background: 'white', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-card)', border: '1px solid var(--brand-border)', overflow: 'auto' }}>
        <table className="table-admin">
          <thead>
            <tr>
              <th>ID narudžbine</th>
              <th>Korisnik</th>
              <th>Iznos</th>
              <th>Datum</th>
              <th>Dostava</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o._id}>
                <td style={{ fontFamily: 'monospace', fontWeight: 600 }}>{o._id}</td>
                <td>{o.korisnik?.ime || o.korisnik}</td>
                <td style={{ fontWeight: 700 }}>{formatCena(o.ukupno)} RSD</td>
                <td style={{ color: 'var(--brand-text-muted)', fontSize: 13 }}>{o.datum}</td>
                <td>
                  <span style={{
                    background: o.dostava === 'Dostava' ? '#cce5ff' : '#d4edda',
                    color: o.dostava === 'Dostava' ? '#004085' : '#155724',
                    padding: '3px 10px', borderRadius: 20, fontSize: 12
                  }}>
                    {o.dostava === 'Dostava' ? '🚚' : '🏪'} {o.dostava}
                  </span>
                </td>
                <td>
                  <select
                    className="form-input"
                    value={o.status}
                    onChange={e => handleStatusChange(o._id, e.target.value)}
                    style={{ padding: '5px 10px', fontSize: 12, width: 'auto',
                      background: o.status === 'isporučeno' ? '#d4edda' : o.status === 'otkazano' ? '#f8d7da' : '#fff3cd' }}
                  >
                    {statusOptions.map(s => <option key={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const AdminKorisnici = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    userService.getAll().then(setUsers);
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Obriši korisnika?')) {
      await userService.delete(id);
      setUsers(prev => prev.filter(x => x._id !== id));
    }
  };

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 32, marginBottom: 8 }}>Korisnici</h1>
      <p style={{ color: 'var(--brand-text-muted)', marginBottom: 32 }}>{users.length} registrovanih korisnika</p>

      <div style={{ background: 'white', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-card)', border: '1px solid var(--brand-border)', overflow: 'auto' }}>
        <table className="table-admin">
          <thead>
            <tr>
              <th>Korisnik</th>
              <th>Email</th>
              <th>Uloga</th>
              <th>Datum registracije</th>
              <th>Akcije</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u._id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 34, height: 34, borderRadius: '50%',
                      background: u.role === 'admin' ? 'var(--brand-accent)' : '#cce5ff',
                      color: u.role === 'admin' ? 'var(--brand-primary)' : '#004085',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 700, fontSize: 14
                    }}>
                      {u.ime.charAt(0)}
                    </div>
                    <span style={{ fontWeight: 500 }}>{u.ime}</span>
                  </div>
                </td>
                <td style={{ color: 'var(--brand-text-muted)', fontSize: 13 }}>{u.email}</td>
                <td>
                  <span style={{
                    padding: '3px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600,
                    background: u.role === 'admin' ? '#f5e6b8' : '#d4edda',
                    color: u.role === 'admin' ? '#8a6820' : '#155724',
                  }}>
                    {u.role === 'admin' ? '⚙️ Admin' : '👤 Kupac'}
                  </span>
                </td>
                <td style={{ color: 'var(--brand-text-muted)', fontSize: 13 }}>{u.createdAt ? u.createdAt.split('T')[0] : (u.datum || '-')}</td>
                <td>
                  {u.role !== 'admin' && (
                    <button
                      onClick={() => handleDelete(u._id)}
                      style={{ background: '#fee', border: '1px solid #fcc', borderRadius: 6, padding: '5px 12px', cursor: 'pointer', fontSize: 12, color: 'var(--brand-danger)' }}
                    >
                      🗑 Briši
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
