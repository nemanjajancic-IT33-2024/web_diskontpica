import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import { ToastProvider } from './components/Toast';

const App = () => {
  return (
    <ToastProvider>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </ToastProvider>
  );
};

export default App;
