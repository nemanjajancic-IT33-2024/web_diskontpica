import React from 'react';

const FormContainer = ({ children, maxWidth = 480 }) => (
  <div style={{
    minHeight: '70vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 16px',
    background: 'var(--brand-surface)',
  }}>
    <div style={{
      background: 'white',
      borderRadius: 'var(--radius)',
      padding: 40,
      width: '100%',
      maxWidth,
      boxShadow: 'var(--shadow-hover)',
      border: '1px solid var(--brand-border)',
    }}>
      {children}
    </div>
  </div>
);

export default FormContainer;
