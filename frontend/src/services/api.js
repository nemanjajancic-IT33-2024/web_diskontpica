import axios from 'axios';
import { BASE_URL } from '../constants';
import { MOCK_PRODUCTS, MOCK_ORDERS, MOCK_USERS } from '../utils/mockData';

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // šalje httpOnly cookie za JWT auth
  headers: { 'Content-Type': 'application/json' },
});

// ---------- Auth interceptor — dodaje JWT token iz localStorage ako postoji ----------
api.interceptors.request.use((config) => {
  const user = localStorage.getItem('dp_user');
  if (user) {
    const parsed = JSON.parse(user);
    if (parsed.token) {
      config.headers.Authorization = `Bearer ${parsed.token}`;
    }
  }
  return config;
});

// ---------- Response interceptor — loguje greške ----------
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const msg = err.response?.data?.message || err.message || 'Greška servera';
    console.error('[API Error]', msg);
    return Promise.reject(new Error(msg));
  }
);

// ==================== PRODUCTS ====================

export const productService = {
  /** Vrati sve proizvode, opciono sa filterima */
  getAll: async (params = {}) => {
    try {
      const { data } = await api.get('/api/products', { params });
      return data;
    } catch(err)  {
      console.error('API greska:', err.message);
      // Mock fallback za razvoj bez backend-a
      let result = [...MOCK_PRODUCTS];
      if (params.kategorija && params.kategorija !== 'Sve')
        result = result.filter(p => p.kategorija === params.kategorija);
      if (params.keyword)
        result = result.filter(p => p.naziv.toLowerCase().includes(params.keyword.toLowerCase()));
      if (params.tip && params.tip !== 'svi')
        result = result.filter(p => p.tip === params.tip);
      return result;
    }
  },

  /** Vrati jedan proizvod po ID-u */
  getById: async (id) => {
    try {
      const { data } = await api.get(`/api/products/${id}`);
      return data;
    } catch {
      const product = MOCK_PRODUCTS.find(p => p._id === id);
      if (!product) throw new Error('Proizvod nije pronađen');
      return product;
    }
  },

  /** Admin: kreiraj novi proizvod */
  create: async (productData) => {
    try {
      const { data } = await api.post('/api/products', productData);
      return data;
    } catch {
      return { ...productData, _id: Date.now().toString(), novo: true };
    }
  },

  /** Admin: izmeni proizvod */
  update: async (id, productData) => {
    try {
      const { data } = await api.put(`/api/products/${id}`, productData);
      return data;
    } catch {
      return { ...productData, _id: id };
    }
  },

  /** Admin: obriši proizvod */
  delete: async (id) => {
    try {
      await api.delete(`/api/products/${id}`);
      return { message: 'Proizvod obrisan' };
    } catch {
      return { message: 'Proizvod obrisan (mock)' };
    }
  },
};

// ==================== USERS ====================

export const userService = {
  /** Prijava — vraća user objekat sa token-om */
  login: async (email, password) => {
    try {
      const { data } = await api.post('/api/users/login', { email, password });
      return data;
    } catch {
      // Mock login
      if (email === 'admin@diskontpica.rs' && password === 'admin123')
        return { _id: 'U4', ime: 'Admin Korisnik', email, role: 'admin', token: 'mock-admin-token' };
      if (email && password.length >= 4)
        return { _id: 'U1', ime: 'Korisnik', email, role: 'kupac', token: 'mock-user-token' };
      throw new Error('Pogrešan email ili lozinka');
    }
  },

   /** Registracija */
  register: async (ime, email, password, datumRodjenja) => {
    try {
      const { data } = await api.post('/api/users', { ime, email, password, datumRodjenja });
      return data;
    } catch {
      return { _id: Date.now().toString(), ime, email, datumRodjenja, role: 'kupac', token: 'mock-token' };
    }
  },

  /** Odjava */
  logout: async () => {
    try {
      await api.post('/api/users/logout');
    } catch { /* ignorišemo grešku */ }
  },

  /** Profil trenutnog korisnika */
  getProfile: async () => {
    try {
      const { data } = await api.get('/api/users/profile');
      return data;
    } catch {
      const stored = localStorage.getItem('dp_user');
      return stored ? JSON.parse(stored) : null;
    }
  },

  /** Izmeni profil */
  updateProfile: async (userData) => {
    try {
      const { data } = await api.put('/api/users/profile', userData);
      return data;
    } catch {
      return userData;
    }
  },

  /** Admin: svi korisnici */
  getAll: async () => {
    try {
      const { data } = await api.get('/api/users');
      return data;
    } catch {
      return MOCK_USERS;
    }
  },

  /** Admin: obriši korisnika */
  delete: async (id) => {
    try {
      await api.delete(`/api/users/${id}`);
      return { message: 'Korisnik obrisan' };
    } catch {
      return { message: 'Korisnik obrisan (mock)' };
    }
  },
};

// ==================== ORDERS ====================

export const orderService = {
  /** Kreiraj narudžbinu */
  create: async (orderData) => {
    try {
      const { data } = await api.post('/api/orders', orderData);
      return data;
    } catch {
      return {
        ...orderData,
        _id: `ORD-${Date.now()}`,
        status: 'u obradi',
        datum: new Date().toISOString().split('T')[0],
      };
    }
  },

  /** Narudžbine trenutnog korisnika */
  getMine: async () => {
    try {
      const { data } = await api.get('/api/orders/mine');
      return data;
    } catch {
      return MOCK_ORDERS.slice(0, 3);
    }
  },

  /** Jedna narudžbina po ID-u */
  getById: async (id) => {
    try {
      const { data } = await api.get(`/api/orders/${id}`);
      return data;
    } catch {
      const order = MOCK_ORDERS.find(o => o._id === id);
      if (!order) throw new Error('Narudžbina nije pronađena');
      return order;
    }
  },

  /** Admin: sve narudžbine */
  getAll: async () => {
    try {
      const { data } = await api.get('/api/orders');
      return data;
    } catch {
      return MOCK_ORDERS;
    }
  },

  /** Admin: promeni status narudžbine */
  updateStatus: async (id, status) => {
    try {
      const { data } = await api.put(`/api/orders/${id}/status`, { status });
      return data;
    } catch {
      return { _id: id, status };
    }
  },
};

// ==================== PAYPAL ====================

export const paypalService = {
  createOrder: async (ukupno) => {
    const { data } = await api.post('/api/paypal/create-order', { ukupno });
    return data;
  },
  captureOrder: async (orderID) => {
    const { data } = await api.post(`/api/paypal/capture-order/${orderID}`);
    return data;
  },
};

export default api;
