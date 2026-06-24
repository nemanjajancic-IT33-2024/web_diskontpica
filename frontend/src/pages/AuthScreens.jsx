import { userService } from '../services/api';
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setCredentials } from '../slices/authSlice';
import FormContainer from '../components/FormContainer';
import Loader from '../components/Loader';
import Message from '../components/Message';

export const PrijavaPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const redirect = new URLSearchParams(location.search).get('redirect') || '/';

  const [form, setForm] = useState({ email: '', lozinka: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

 const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await userService.login(form.email, form.lozinka);
      dispatch(setCredentials(user));
      navigate(user.role === 'admin' ? '/admin' : redirect);
    } catch (err) {
      setError(err.message || 'Pogrešan email ili lozinka.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormContainer>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <span style={{ fontSize: 48 }}>🍾</span>
        <h2 style={{ fontFamily: 'var(--font-display)', marginTop: 12, marginBottom: 6 }}>Dobrodošli nazad</h2>
        <p style={{ color: 'var(--brand-text-muted)', fontSize: 14 }}>Prijavite se na vaš nalog</p>
      </div>

      {error && <Message variant="danger" dismissible onDismiss={() => setError('')}>{error}</Message>}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Email adresa</label>
          <input
            type="email"
            className="form-input"
            placeholder="vase@email.com"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>
        <div style={{ marginBottom: 24 }}>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Lozinka</label>
          <input
            type="password"
            className="form-input"
            placeholder="Unesite lozinku"
            value={form.lozinka}
            onChange={e => setForm({ ...form, lozinka: e.target.value })}
            required
          />
        </div>

        {loading ? (
          <Loader size="sm" text="Prijavljivanje..." />
        ) : (
          <button type="submit" className="btn-brand" style={{ width: '100%', padding: 14, fontSize: 15 }}>
            Prijavi se
          </button>
        )}
      </form>

      <div style={{ textAlign: 'center', marginTop: 24 }}>
        <p style={{ fontSize: 14, color: 'var(--brand-text-muted)' }}>
          Nemate nalog?{' '}
          <Link to={redirect ? `/registracija?redirect=${redirect}` : '/registracija'}
            style={{ color: 'var(--brand-accent)', fontWeight: 600 }}>
            Registrujte se
          </Link>
        </p>
      </div>

      <div style={{
        marginTop: 24, padding: 14, background: 'var(--brand-surface)',
        borderRadius: 8, fontSize: 12, color: 'var(--brand-text-muted)', lineHeight: 1.7,
      }}>
        <strong>Demo nalogovi:</strong><br />
        👤 Kupac: bilo koji email + lozinka (min 4 znaka)<br />
        ⚙️ Admin: admin@diskontpica.rs / admin123
      </div>
    </FormContainer>
  );
};

export const RegistracijaPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const redirect = new URLSearchParams(location.search).get('redirect') || '/';

  const [form, setForm] = useState({ ime: '', prezime: '', email: '', lozinka: '', potvrda: '', telefon: '', datumRodjenja: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.lozinka !== form.potvrda) { setError('Lozinke se ne poklapaju.'); return; }
    if (form.lozinka.length < 6) { setError('Lozinka mora imati najmanje 6 karaktera.'); return; }
    if (!form.datumRodjenja) { setError('Datum rođenja je obavezan.'); return; }
    const rodjen = new Date(form.datumRodjenja);
    if (rodjen > new Date()) { setError('Datum rođenja ne može biti u budućnosti.'); return; }
    setLoading(true);
    try {
      const user = await userService.register(`${form.ime} ${form.prezime}`, form.email, form.lozinka, form.datumRodjenja);
      dispatch(setCredentials(user));
      navigate(redirect);
    } catch (err) {
      setError(err.message || 'Greška pri registraciji.');
    } finally {
      setLoading(false);
    }
  };

  const field = (key, label, type = 'text', placeholder = '', required = true) => (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>{label}</label>
      <input
        type={type}
        className="form-input"
        placeholder={placeholder}
        value={form[key]}
        onChange={e => setForm({ ...form, [key]: e.target.value })}
        required={required}
      />
    </div>
  );

  return (
    <FormContainer maxWidth={520}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <span style={{ fontSize: 48 }}>👤</span>
        <h2 style={{ fontFamily: 'var(--font-display)', marginTop: 12, marginBottom: 6 }}>Napravite nalog</h2>
        <p style={{ color: 'var(--brand-text-muted)', fontSize: 14 }}>Brza i besplatna registracija</p>
      </div>

      {error && <Message variant="danger" dismissible onDismiss={() => setError('')}>{error}</Message>}

      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-6">{field('ime', 'Ime', 'text', 'Vaše ime')}</div>
          <div className="col-6">{field('prezime', 'Prezime', 'text', 'Vaše prezime')}</div>
        </div>
        {field('email', 'Email adresa', 'email', 'vase@email.com')}
        {field('telefon', 'Telefon (opciono)', 'tel', '+381 ...', false)}
        <div style={{ marginBottom: 16 }}>
  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Datum rođenja</label>
  <input
    type="date"
    className="form-input"
    value={form.datumRodjenja}
    max={new Date().toISOString().split('T')[0]}
    onChange={e => setForm({ ...form, datumRodjenja: e.target.value })}
    required
  />
  <p style={{ fontSize: 12, color: 'var(--brand-text-muted)', marginTop: 6 }}>
    🔒 Potreban za kupovinu alkoholnih pića (zakonski minimum 18 godina)
  </p>
</div>
        {field('lozinka', 'Lozinka', 'password', 'Min. 6 karaktera')}
        {field('potvrda', 'Potvrdite lozinku', 'password', 'Ponovite lozinku')}

        {loading ? (
          <Loader size="sm" text="Kreiranje naloga..." />
        ) : (
          <button type="submit" className="btn-accent" style={{ width: '100%', padding: 14, fontSize: 15, marginTop: 8 }}>
            Napravite nalog
          </button>
        )}
      </form>

      <div style={{ textAlign: 'center', marginTop: 20 }}>
        <p style={{ fontSize: 14, color: 'var(--brand-text-muted)' }}>
          Već imate nalog?{' '}
          <Link to={redirect ? `/prijava?redirect=${redirect}` : '/prijava'}
            style={{ color: 'var(--brand-accent)', fontWeight: 600 }}>
            Prijavite se
          </Link>
        </p>
      </div>
    </FormContainer>
  );
};
