import { orderService } from '../services/api';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateCartQty, clearCartItems } from '../slices/cartSlice';
import { addOrder } from '../slices/ordersSlice';
import { formatCena } from '../utils/mockData';



export const KorpaPage = () => {
  const dispatch = useDispatch();
  const { cartItems: items } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.auth);
  const total = items.reduce((sum, i) => sum + i.cena * i.qty, 0);
  const navigate = useNavigate();

  const dostava = total >= 5000 ? 0 : 350;
  const ukupno = total + dostava;

  if (!userInfo) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 20px' }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🔒</div>
        <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 12 }}>Prijavite se za pristup korpi</h3>
        <p style={{ color: 'var(--brand-text-muted)', marginBottom: 24 }}>Morate biti prijavljeni da biste koristili korpu i kupovali.</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Link to="/prijava"><button className="btn-brand" style={{ padding: '12px 28px' }}>Prijava</button></Link>
          <Link to="/registracija"><button className="btn-outline" style={{ padding: '12px 28px' }}>Registracija</button></Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 20px' }}>
        <div style={{ fontSize: 80, marginBottom: 16 }}>🛒</div>
        <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 12 }}>Vaša korpa je prazna</h3>
        <p style={{ color: 'var(--brand-text-muted)', marginBottom: 24 }}>Dodajte neka pića iz naše bogate ponude!</p>
        <Link to="/proizvodi"><button className="btn-brand" style={{ padding: '12px 28px' }}>Pregledaj pića</button></Link>
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--brand-surface)', minHeight: '80vh', padding: '40px 0' }}>
      <div className="container">
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, marginBottom: 32 }}>
          Vaša korpa
        </h1>
        <div className="row">
          {/* Items */}
          <div className="col-lg-8 mb-4">
            <div style={{ background: 'white', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-card)', border: '1px solid var(--brand-border)', overflow: 'hidden' }}>
              {items.map((item, i) => (
                <div key={item._id} style={{
                  display: 'flex',
                  gap: 20,
                  padding: '20px 24px',
                  alignItems: 'center',
                  borderBottom: i < items.length - 1 ? '1px solid var(--brand-border)' : 'none',
                }}>
                  <div style={{
                    width: 80, height: 80, borderRadius: 12,
                    background: '#f8f5ef', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    overflow: 'hidden'
                  }}>
                    <img
                      src={item.slika}
                      alt={item.naziv}
                      style={{ width: '100%', height: '100%', objectFit: 'contain', padding: 8 }}
                      onError={e => { e.target.style.display = 'none'; }}
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h5 style={{ fontFamily: 'var(--font-display)', fontSize: 16, margin: '0 0 4px' }}>{item.naziv}</h5>
                    <p style={{ fontSize: 13, color: 'var(--brand-text-muted)', margin: 0 }}>
                      {item.zapremina} • {formatCena(item.cena)} RSD/kom
                    </p>
                  </div>
                  <div className="quantity-control">
                    <button className="quantity-btn" onClick={() => dispatch(updateCartQty({ id: item._id, qty: item.qty - 1 }))}>−</button>
                    <span className="quantity-display" style={{ minWidth: 32 }}>{item.qty}</span>
                    <button className="quantity-btn" onClick={() => dispatch(updateCartQty({ id: item._id, qty: item.qty + 1 }))}>+</button>
                  </div>
                  <div style={{ textAlign: 'right', minWidth: 100 }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700 }}>
                      {formatCena(item.cena * item.qty)} RSD
                    </div>
                  </div>
                  <button
                    onClick={() => dispatch(removeFromCart(item._id))}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20, color: 'var(--brand-text-muted)', padding: '4px 8px' }}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="col-lg-4">
            <div style={{ background: 'white', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-card)', border: '1px solid var(--brand-border)', padding: '28px' }}>
              <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 24 }}>Pregled narudžbine</h4>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 15 }}>
                <span style={{ color: 'var(--brand-text-muted)' }}>Međuzbir</span>
                <span>{formatCena(total)} RSD</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, fontSize: 15 }}>
                <span style={{ color: 'var(--brand-text-muted)' }}>Dostava</span>
                <span style={{ color: dostava === 0 ? 'var(--brand-success)' : 'inherit' }}>
                  {dostava === 0 ? 'Besplatno' : `${formatCena(dostava)} RSD`}
                </span>
              </div>
              {dostava > 0 && (
                <p style={{ fontSize: 12, color: 'var(--brand-text-muted)', marginBottom: 16, background: 'var(--brand-surface)', borderRadius: 8, padding: '10px 14px' }}>
                  💡 Dodajte još {formatCena(5000 - total)} RSD za besplatnu dostavu
                </p>
              )}
              <div style={{ borderTop: '1px solid var(--brand-border)', paddingTop: 16, marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontWeight: 600, fontSize: 16 }}>Ukupno</span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700 }}>
                  {formatCena(ukupno)} RSD
                </span>
              </div>
              <button
                className="btn-accent"
                style={{ width: '100%', padding: '14px', fontSize: 15, marginBottom: 10 }}
                onClick={() => navigate('/checkout')}
              >
                Nastavi ka plaćanju →
              </button>
              <Link to="/proizvodi">
                <button className="btn-outline" style={{ width: '100%', padding: '12px' }}>
                  ← Nastavi kupovinu
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------- PayPal demo modal ----------
const PayPalModal = ({ ukupno, onClose, onSuccess }) => {
  const [stage, setStage] = useState('login'); // 'login' | 'pay'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStage('pay');
    }, 700);
  };

  const handlePay = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSuccess(email);
    }, 900);
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000, padding: 20,
    }} onClick={onClose}>
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: 'white', borderRadius: 12, width: '100%', maxWidth: 380,
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)', overflow: 'hidden',
        }}
      >
        {/* PayPal header */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
            <span style={{ fontFamily: 'Arial, sans-serif', fontWeight: 700, fontSize: 22, color: '#003087' }}>Pay</span>
            <span style={{ fontFamily: 'Arial, sans-serif', fontWeight: 700, fontSize: 22, color: '#0070ba' }}>Pal</span>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: '#999' }}>✕</button>
        </div>

        {stage === 'login' ? (
          <form onSubmit={handleLogin} style={{ padding: '28px 24px' }}>
            <p style={{ fontSize: 14, color: '#444', marginBottom: 20, textAlign: 'center' }}>
              Prijavite se da biste platili <strong>{formatCena(ukupno)} RSD</strong>
            </p>
            <input
              type="email"
              placeholder="Email adresa"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              style={{
                width: '100%', padding: '12px 14px', marginBottom: 12,
                border: '1px solid #cbd2d6', borderRadius: 6, fontSize: 14, boxSizing: 'border-box'
              }}
            />
            <input
              type="password"
              placeholder="Lozinka"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              style={{
                width: '100%', padding: '12px 14px', marginBottom: 20,
                border: '1px solid #cbd2d6', borderRadius: 6, fontSize: 14, boxSizing: 'border-box'
              }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%', padding: '13px', background: '#0070ba', color: 'white',
                border: 'none', borderRadius: 24, fontSize: 16, fontWeight: 600, cursor: 'pointer',
              }}
            >
              {loading ? 'Prijavljivanje...' : 'Log In'}
            </button>
            <p style={{ fontSize: 11, color: '#999', textAlign: 'center', marginTop: 18 }}>
              🔒 Demo prikaz — ovo nije pravi PayPal nalog, nikakvi podaci se ne šalju.
            </p>
          </form>
        ) : (
          <div style={{ padding: '28px 24px', textAlign: 'center' }}>
            <div style={{
              width: 48, height: 48, borderRadius: '50%', background: '#eaf4fb',
              display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 22
            }}>
              👤
            </div>
            <p style={{ fontSize: 13, color: '#666', marginBottom: 4 }}>Prijavljeni kao</p>
            <p style={{ fontSize: 15, fontWeight: 600, marginBottom: 24 }}>{email}</p>

            <div style={{ background: '#f7f9fa', borderRadius: 8, padding: '16px 20px', marginBottom: 24 }}>
              <div style={{ fontSize: 13, color: '#666', marginBottom: 4 }}>Ukupno za plaćanje</div>
              <div style={{ fontSize: 26, fontWeight: 700, color: '#003087' }}>{formatCena(ukupno)} RSD</div>
            </div>

            <button
              onClick={handlePay}
              disabled={loading}
              style={{
                width: '100%', padding: '13px', background: '#ffc439', color: '#003087',
                border: 'none', borderRadius: 24, fontSize: 16, fontWeight: 700, cursor: 'pointer', marginBottom: 10,
              }}
            >
              {loading ? 'Obrada...' : 'Pay Now'}
            </button>
            <button
              onClick={() => setStage('login')}
              style={{ width: '100%', padding: '10px', background: 'none', border: 'none', color: '#0070ba', fontSize: 13, cursor: 'pointer' }}
            >
              ← Odjavi se
            </button>
            <p style={{ fontSize: 11, color: '#999', marginTop: 14 }}>
              🔒 Demo prikaz — simulacija plaćanja, bez prave naplate.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export const CheckoutPage = () => {
  const dispatch = useDispatch();
  const { cartItems: items } = useSelector((state) => state.cart);
  const total = items.reduce((sum, i) => sum + i.cena * i.qty, 0);
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ adresa: '', grad: '', postanski: '', telefon: '', napomena: '' });
  const [dostavaType, setDostavaType] = useState('dostava');
  const [paymentMethod, setPaymentMethod] = useState('pouzecem');
  const [cardData, setCardData] = useState({ brojKartice: '', imeNaKartici: '', datumIsteka: '', cvv: '' });
  const [paypalEmail, setPaypalEmail] = useState('');
  const [paypalPotvrdjen, setPaypalPotvrdjen] = useState(false);
  const [showPaypalModal, setShowPaypalModal] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [loading, setLoading] = useState(false);
  const [orderDone, setOrderDone] = useState(false);
  const [formError, setFormError] = useState('');

  const dostava = dostavaType === 'dostava' ? (total >= 5000 ? 0 : 350) : 0;
  const ukupno = total + dostava;

  const handleOrder = async () => {
    setLoading(true);
    const novaNarudzbina = {
      stavke: items.map(i => ({ proizvod: i._id, naziv: i.naziv, kolicina: i.qty, cena: i.cena })),
      ukupno: ukupno,
      adresa: dostavaType === 'dostava' ? `${form.adresa}, ${form.grad} ${form.postanski}` : 'Lično preuzimanje',
    };
    try {
      await orderService.create(novaNarudzbina);
      dispatch(clearCartItems());
      setOrderDone(true);
    } catch (err) {
      setFormError('Greška prilikom slanja narudžbine. Pokušajte ponovo.');
    } finally {
      setLoading(false);
    }
  };

  if (orderDone) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 20px', maxWidth: 480, margin: '0 auto' }}>
        <div style={{ fontSize: 80, marginBottom: 20 }}>✅</div>
        <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: 12 }}>Narudžbina potvrđena!</h2>
        <p style={{ color: 'var(--brand-text-muted)', fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
          Hvala na narudžbini! Poslaćemo vam potvrdu na email. Vaša narudžbina će biti isporučena u roku od 24 sata.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Link to="/"><button className="btn-brand" style={{ padding: '12px 28px' }}>Početna</button></Link>
          <Link to="/narudzbine"><button className="btn-outline" style={{ padding: '12px 28px' }}>Moje narudžbine</button></Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--brand-surface)', minHeight: '80vh', padding: '40px 0' }}>
      {showPaypalModal && (
        <PayPalModal
          ukupno={ukupno}
          onClose={() => setShowPaypalModal(false)}
          onSuccess={(email) => {
            setPaypalEmail(email);
            setPaypalPotvrdjen(true);
            setShowPaypalModal(false);
            setStep(3);
          }}
        />
      )}

      <div className="container" style={{ maxWidth: 900 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, marginBottom: 8 }}>Finalizacija narudžbine</h1>

        {/* Steps */}
        <div style={{ display: 'flex', gap: 0, marginBottom: 40 }}>
          {['Dostava', 'Plaćanje', 'Pregled'].map((s, i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                background: step >= i + 1 ? 'var(--brand-primary)' : 'var(--brand-border)',
                color: step >= i + 1 ? 'white' : 'var(--brand-text-muted)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 14, fontWeight: 700
              }}>{i + 1}</div>
              <span style={{ marginLeft: 8, fontSize: 13, fontWeight: step === i + 1 ? 600 : 400, color: step === i + 1 ? 'var(--brand-text)' : 'var(--brand-text-muted)' }}>{s}</span>
              {i < 2 && <div style={{ flex: 1, height: 1, background: 'var(--brand-border)', margin: '0 12px' }} />}
            </div>
          ))}
        </div>

        <div className="row">
          <div className="col-lg-8 mb-4">
            <div style={{ background: 'white', borderRadius: 'var(--radius)', padding: '32px', boxShadow: 'var(--shadow-card)', border: '1px solid var(--brand-border)' }}>
              {step === 1 && (
                <div>
                  <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 24 }}>Način dostave</h4>
                  <div style={{ display: 'flex', gap: 12, marginBottom: 28 }}>
                    {[['dostava', '🚚', 'Dostava na adresu', `${total >= 5000 ? 'Besplatno' : '350 RSD'}`],
                      ['preuzimanje', '🏪', 'Lično preuzimanje', 'Besplatno']].map(([val, icon, label, price]) => (
                      <div
                        key={val}
                        onClick={() => setDostavaType(val)}
                        style={{
                          flex: 1, padding: '18px', borderRadius: 'var(--radius-sm)',
                          border: `2px solid ${dostavaType === val ? 'var(--brand-accent)' : 'var(--brand-border)'}`,
                          cursor: 'pointer', textAlign: 'center',
                          background: dostavaType === val ? 'var(--brand-accent-light)' : 'white',
                          transition: 'all 0.2s'
                        }}
                      >
                        <div style={{ fontSize: 32, marginBottom: 8 }}>{icon}</div>
                        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{label}</div>
                        <div style={{ color: 'var(--brand-text-muted)', fontSize: 13 }}>{price}</div>
                      </div>
                    ))}
                  </div>

                  {dostavaType === 'dostava' && (
                    <div>
                      <h5 style={{ fontFamily: 'var(--font-display)', marginBottom: 16 }}>Adresa dostave</h5>
                      <div className="row">
                        <div className="col-12 mb-3">
                          <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Adresa</label>
                          <input className="form-input" placeholder="Ulica i broj" value={form.adresa} onChange={e => setForm({ ...form, adresa: e.target.value })} />
                        </div>
                        <div className="col-8 mb-3">
                          <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Grad</label>
                          <input className="form-input" placeholder="Novi Sad" value={form.grad} onChange={e => setForm({ ...form, grad: e.target.value })} />
                        </div>
                        <div className="col-4 mb-3">
                          <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Poštanski</label>
                          <input className="form-input" placeholder="21000" value={form.postanski} onChange={e => setForm({ ...form, postanski: e.target.value })} />
                        </div>
                        <div className="col-12 mb-3">
                          <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Telefon</label>
                          <input className="form-input" placeholder="+381 ..." value={form.telefon} onChange={e => setForm({ ...form, telefon: e.target.value })} />
                        </div>
                        <div className="col-12">
                          <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Napomena (opciono)</label>
                          <textarea className="form-input" rows={3} placeholder="Posebne instrukcije za dostavu..." value={form.napomena} onChange={e => setForm({ ...form, napomena: e.target.value })} style={{ resize: 'none' }} />
                        </div>
                      </div>
                    </div>
                  )}
                  {formError && (
                    <div style={{ marginTop: 16, padding: '10px 14px', background: '#fff3f3', border: '1px solid var(--brand-danger)', borderRadius: 8, color: 'var(--brand-danger)', fontSize: 13 }}>
                      ⚠️ {formError}
                    </div>
                  )}
                  <button className="btn-brand" style={{ marginTop: 16, padding: '12px 32px' }} onClick={() => {
                    setFormError('');
                    if (dostavaType === 'dostava') {
                      if (!form.adresa.trim()) { setFormError('Molimo unesite adresu dostave.'); return; }
                      if (!form.telefon.trim()) { setFormError('Molimo unesite broj telefona.'); return; }
                    }
                    setStep(2);
                  }}>
                    Nastavi →
                  </button>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 24 }}>Način plaćanja</h4>
                  {[['pouzecem', '💵', 'Pouzećem', 'Platite kuriru pri preuzimanju'],
                    ['paypal', '🔵', 'PayPal', 'Sigurno online plaćanje'],
                    ['kartica', '💳', 'Kreditna/debitna kartica', 'Visa, Mastercard, Maestro']].map(([val, icon, label, desc]) => (
                    <div
                      key={val}
                      onClick={() => {
                        setPaymentMethod(val);
                        if (val === 'paypal' && !paypalPotvrdjen) {
                          setShowPaypalModal(true);
                        }
                      }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 16,
                        padding: '18px 20px', borderRadius: 'var(--radius-sm)',
                        border: `2px solid ${paymentMethod === val ? 'var(--brand-accent)' : 'var(--brand-border)'}`,
                        background: paymentMethod === val ? 'var(--brand-accent-light)' : 'white',
                        cursor: 'pointer', marginBottom: 12, transition: 'all 0.2s'
                      }}
                    >
                      <span style={{ fontSize: 28 }}>{icon}</span>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14 }}>{label}</div>
                        <div style={{ fontSize: 12, color: 'var(--brand-text-muted)' }}>{desc}</div>
                      </div>
                      <div style={{ marginLeft: 'auto', width: 20, height: 20, borderRadius: '50%', border: '2px solid', borderColor: paymentMethod === val ? 'var(--brand-accent)' : 'var(--brand-border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {paymentMethod === val && <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--brand-accent)' }} />}
                      </div>
                    </div>
                  ))}

                  {paymentMethod === 'paypal' && (
                    <div style={{
                      background: paypalPotvrdjen ? '#eafaf0' : 'var(--brand-surface)',
                      border: paypalPotvrdjen ? '1px solid var(--brand-success)' : 'none',
                      borderRadius: 'var(--radius-sm)', padding: 16, marginTop: 8,
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                    }}>
                      {paypalPotvrdjen ? (
                        <span style={{ fontSize: 13, color: 'var(--brand-success)', fontWeight: 600 }}>
                          ✓ Povezan PayPal nalog: {paypalEmail}
                        </span>
                      ) : (
                        <span style={{ fontSize: 13, color: 'var(--brand-text-muted)' }}>
                          Nije povezan PayPal nalog
                        </span>
                      )}
                      <button
                        className="btn-outline"
                        style={{ fontSize: 12, padding: '6px 14px' }}
                        onClick={() => setShowPaypalModal(true)}
                      >
                        {paypalPotvrdjen ? 'Promeni nalog' : 'Poveži se sa PayPal'}
                      </button>
                    </div>
                  )}

                  {paymentMethod === 'kartica' && (
                    <div style={{ background: 'var(--brand-surface)', borderRadius: 'var(--radius-sm)', padding: 20, marginTop: 8 }}>
                      <h5 style={{ fontSize: 14, marginBottom: 14 }}>Podaci kartice</h5>
                      <div className="row">
                        <div className="col-12 mb-3">
                          <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Broj kartice</label>
                          <input
                            className="form-input"
                            placeholder="1234 5678 9012 3456"
                            maxLength={19}
                            value={cardData.brojKartice}
                            onChange={e => {
                              const cleaned = e.target.value.replace(/[^\d]/g, '').slice(0, 16);
                              const formatted = cleaned.replace(/(.{4})/g, '$1 ').trim();
                              setCardData({ ...cardData, brojKartice: formatted });
                            }}
                          />
                        </div>
                        <div className="col-12 mb-3">
                          <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Ime na kartici</label>
                          <input
                            className="form-input"
                            placeholder="PETAR PETROVIĆ"
                            value={cardData.imeNaKartici}
                            onChange={e => setCardData({ ...cardData, imeNaKartici: e.target.value })}
                          />
                        </div>
                        <div className="col-6 mb-3">
                          <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Datum isteka</label>
                          <input
                            className="form-input"
                            placeholder="MM/GG"
                            maxLength={5}
                            value={cardData.datumIsteka}
                            onChange={e => {
                              let v = e.target.value.replace(/[^\d]/g, '').slice(0, 4);
                              if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2);
                              setCardData({ ...cardData, datumIsteka: v });
                            }}
                          />
                        </div>
                        <div className="col-6 mb-3">
                          <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>CVV</label>
                          <input
                            className="form-input"
                            placeholder="123"
                            maxLength={3}
                            type="password"
                            value={cardData.cvv}
                            onChange={e => setCardData({ ...cardData, cvv: e.target.value.replace(/[^\d]/g, '') })}
                          />
                        </div>
                      </div>
                      <p style={{ fontSize: 12, color: 'var(--brand-text-muted)' }}>
                        🔒 Demo prikaz — podaci kartice se ne čuvaju i ne šalju nigde, samo simuliraju unos.
                      </p>
                    </div>
                  )}

                  {paymentError && (
                    <div style={{ marginTop: 16, padding: '10px 14px', background: '#fff3f3', border: '1px solid var(--brand-danger)', borderRadius: 8, color: 'var(--brand-danger)', fontSize: 13 }}>
                      ⚠️ {paymentError}
                    </div>
                  )}

                  <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
                    <button className="btn-outline" style={{ padding: '12px 24px' }} onClick={() => setStep(1)}>← Nazad</button>
                    <button className="btn-brand" style={{ padding: '12px 32px' }} onClick={() => {
                      setPaymentError('');
                      if (paymentMethod === 'paypal') {
                        if (!paypalPotvrdjen) {
                          setPaymentError('Povežite se sa PayPal nalogom da biste nastavili.');
                          return;
                        }
                      }
                      if (paymentMethod === 'kartica') {
                        if (cardData.brojKartice.replace(/\s/g, '').length < 16) {
                          setPaymentError('Unesite ispravan broj kartice (16 cifara).');
                          return;
                        }
                        if (!cardData.imeNaKartici.trim()) {
                          setPaymentError('Unesite ime kako stoji na kartici.');
                          return;
                        }
                        if (!/^\d{2}\/\d{2}$/.test(cardData.datumIsteka)) {
                          setPaymentError('Datum isteka mora biti u formatu MM/GG.');
                          return;
                        }
                        if (cardData.cvv.length < 3) {
                          setPaymentError('Unesite ispravan CVV kod (3 cifre).');
                          return;
                        }
                      }
                      setStep(3);
                    }}>
                      Nastavi →
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 24 }}>Pregled narudžbine</h4>
                  {items.map(item => (
                    <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--brand-border)', fontSize: 14 }}>
                      <span>{item.naziv} × {item.qty}</span>
                      <span style={{ fontWeight: 600 }}>{formatCena(item.cena * item.qty)} RSD</span>
                    </div>
                  ))}
                  <div style={{ marginTop: 16, padding: '16px 0', borderTop: '2px solid var(--brand-border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20, fontWeight: 700 }}>
                      <span>Ukupno za plaćanje:</span>
                      <span style={{ fontFamily: 'var(--font-display)', color: 'var(--brand-accent)' }}>{formatCena(ukupno)} RSD</span>
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--brand-text-muted)', marginTop: 8 }}>
                      Plaćanje: {paymentMethod === 'pouzecem' ? 'Pouzećem' : paymentMethod === 'paypal' ? 'PayPal' : 'Kreditna kartica'}
                      {' · '}
                      Dostava: {dostavaType === 'dostava' ? 'Na adresu' : 'Lično preuzimanje'}
                    </div>
                    {paymentMethod === 'paypal' && paypalEmail && (
                      <div style={{ fontSize: 13, color: 'var(--brand-text-muted)', marginTop: 4 }}>
                        PayPal nalog: {paypalEmail}
                      </div>
                    )}
                    {paymentMethod === 'kartica' && cardData.brojKartice && (
                      <div style={{ fontSize: 13, color: 'var(--brand-text-muted)', marginTop: 4 }}>
                        Kartica: •••• •••• •••• {cardData.brojKartice.slice(-4)}
                      </div>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
                    <button className="btn-outline" style={{ padding: '12px 24px' }} onClick={() => setStep(2)}>← Nazad</button>
                    <button
                      className="btn-accent"
                      style={{ flex: 1, padding: '14px', fontSize: 15 }}
                      onClick={handleOrder}
                      disabled={loading}
                    >
                      {loading ? '⏳ Obrađujem...' : '✓ Potvrdi narudžbinu'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Order summary sidebar */}
          <div className="col-lg-4">
            <div style={{ background: 'white', borderRadius: 'var(--radius)', padding: '24px', boxShadow: 'var(--shadow-card)', border: '1px solid var(--brand-border)' }}>
              <h5 style={{ fontFamily: 'var(--font-display)', marginBottom: 16 }}>Vaša korpa ({items.length})</h5>
              {items.map(item => (
                <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 8, color: 'var(--brand-text-muted)' }}>
                  <span>{item.naziv} ×{item.qty}</span>
                  <span>{formatCena(item.cena * item.qty)} RSD</span>
                </div>
              ))}
              <div style={{ borderTop: '1px solid var(--brand-border)', marginTop: 12, paddingTop: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                  <span>Ukupno</span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 18 }}>{formatCena(ukupno)} RSD</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};