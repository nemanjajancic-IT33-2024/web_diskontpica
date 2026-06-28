import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../slices/authSlice';

const Header = () => {
  const dispatch = useDispatch();
  const { userInfo: user } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);
  const count = cartItems.reduce((sum, i) => sum + i.qty, 0);
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const isAdmin = () => user?.role === 'admin';

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  if (location.pathname.startsWith('/admin')) return null;

  return (
    <nav style={{
      background: 'var(--brand-primary)',
      position: 'sticky',
      top: 0,
      zIndex: 999,
      boxShadow: '0 2px 20px rgba(0,0,0,0.2)'
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', height: 70, gap: 32 }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          <img src="/images/logo.png" alt="Diskont Pića logo" style={{ width: 42, height: 42, objectFit: 'contain' }} />
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: 'var(--brand-accent)', fontWeight: 700, lineHeight: 1.1 }}>
              Diskont
            </div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: 10, color: 'rgba(255,255,255,0.6)', letterSpacing: 2, textTransform: 'uppercase' }}>
              Pića
            </div>
          </div>
        </Link>

        {/* Nav Links */}
        <div style={{ display: 'flex', gap: 4, flex: 1 }}>
          {[['/', 'Početna'], ['/proizvodi', 'Pića'], ['/o-nama', 'O nama']].map(([to, label]) => (
            <Link key={to} to={to} style={{
              color: isActive(to) ? 'var(--brand-accent)' : 'rgba(255,255,255,0.75)',
              padding: '8px 16px',
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 500,
              background: isActive(to) ? 'rgba(200,169,81,0.1)' : 'transparent',
              transition: 'all 0.2s'
            }}>
              {label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {/* Cart */}
          <Link to="/korpa" style={{ position: 'relative', color: 'white' }}>
            <div style={{
              width: 42, height: 42, borderRadius: 10,
              background: 'rgba(255,255,255,0.1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20, cursor: 'pointer', transition: 'background 0.2s'
            }}>
              🛒
              {count > 0 && (
                <span style={{
                  position: 'absolute', top: -6, right: -6,
                  background: 'var(--brand-accent)', color: 'var(--brand-primary)',
                  borderRadius: '50%', width: 20, height: 20,
                  fontSize: 11, fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {count}
                </span>
              )}
            </div>
          </Link>

          {/* User area */}
          {user ? (
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  background: 'rgba(255,255,255,0.1)', border: 'none',
                  borderRadius: 10, padding: '8px 14px', color: 'white',
                  cursor: 'pointer', fontSize: 14
                }}
              >
                <span style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: 'var(--brand-accent)', color: 'var(--brand-primary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, fontSize: 12
                }}>
                  {user.ime?.charAt(0).toUpperCase()}
                </span>
                {user.ime?.split(' ')[0]}
                <span style={{ fontSize: 10 }}>▾</span>
              </button>
              {menuOpen && (
                <div style={{
                  position: 'absolute', right: 0, top: '110%',
                  background: 'white', borderRadius: 12,
                  boxShadow: '0 8px 40px rgba(0,0,0,0.15)',
                  minWidth: 180, overflow: 'hidden',
                  border: '1px solid var(--brand-border)'
                }}>
                  <Link to="/profil" onClick={() => setMenuOpen(false)} style={{
                    display: 'block', padding: '12px 18px', color: 'var(--brand-text)',
                    fontSize: 14, borderBottom: '1px solid var(--brand-border)'
                  }}>👤 Moj profil</Link>
                  <Link to="/narudzbine" onClick={() => setMenuOpen(false)} style={{
                    display: 'block', padding: '12px 18px', color: 'var(--brand-text)',
                    fontSize: 14, borderBottom: '1px solid var(--brand-border)'
                  }}>📦 Moje narudžbine</Link>
                  {isAdmin() && (
                    <Link to="/admin" onClick={() => setMenuOpen(false)} style={{
                      display: 'block', padding: '12px 18px', color: 'var(--brand-accent)',
                      fontSize: 14, fontWeight: 600, borderBottom: '1px solid var(--brand-border)'
                    }}>⚙️ Admin panel</Link>
                  )}
                  <button onClick={handleLogout} style={{
                    display: 'block', width: '100%', textAlign: 'left',
                    padding: '12px 18px', color: 'var(--brand-danger)',
                    fontSize: 14, background: 'none', border: 'none', cursor: 'pointer'
                  }}>🚪 Odjavi se</button>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', gap: 8 }}>
              <Link to="/prijava">
                <button className="btn-outline" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.4)', padding: '8px 18px', fontSize: 13 }}>
                  Prijava
                </button>
              </Link>
              <Link to="/registracija">
                <button className="btn-accent" style={{ padding: '8px 18px', fontSize: 13 }}>
                  Registracija
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Header;
