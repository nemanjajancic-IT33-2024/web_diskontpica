import React from 'react';
import ReactDOM from 'react-dom/client';
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store/store';
import './index.css';

import App from './App';
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';

import HomeScreen from './pages/HomeScreen';
import ProductsScreen from './pages/ProductsScreen';
import ProductScreen from './pages/ProductScreen';
import { KorpaPage, CheckoutPage } from './pages/CartScreens';
import { PrijavaPage, RegistracijaPage } from './pages/AuthScreens';
import { ProfilPage, NarudzbinePage, ONamaPage } from './pages/OtherScreens';
import {
  AdminLayout,
  AdminDashboard,
  AdminProizvodi,
  AdminKorisnici,
  AdminNarudzbine,
} from './pages/AdminScreens';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      {/* Javne rute */}
      <Route index element={<HomeScreen />} />
      <Route path="/proizvodi" element={<ProductsScreen />} />
      <Route path="/proizvod/:id" element={<ProductScreen />} />
      <Route path="/prijava" element={<PrijavaPage />} />
      <Route path="/registracija" element={<RegistracijaPage />} />
      <Route path="/o-nama" element={<ONamaPage />} />

      {/* Zaštićene rute — samo prijavljeni korisnici */}
      <Route path="" element={<PrivateRoute />}>
        <Route path="/korpa" element={<KorpaPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/profil" element={<ProfilPage />} />
        <Route path="/narudzbine" element={<NarudzbinePage />} />
      </Route>

      {/* Admin rute — samo admin */}
      <Route path="/admin" element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="proizvodi" element={<AdminProizvodi />} />
          <Route path="korisnici" element={<AdminKorisnici />} />
          <Route path="narudzbine" element={<AdminNarudzbine />} />
        </Route>
      </Route>

      {/* 404 */}
      <Route path="*" element={<div style={{textAlign:'center',padding:'80px 20px'}}><h2>404 - Stranica nije pronađena</h2></div>} />
    </Route>
  )
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>
);
