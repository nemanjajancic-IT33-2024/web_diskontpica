import React from 'react';

const Loader = ({ size = 'md', text = 'Učitavanje...' }) => {
  const sizes = { sm: 40, md: 80, lg: 120 };
  const px = sizes[size] || sizes.md;

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      gap: 16,
    }}>
      <div style={{
        width: px,
        height: px,
        border: `${px * 0.08}px solid var(--brand-border, #e5e0d5)`,
        borderTopColor: 'var(--brand-accent, #c8a951)',
        borderRadius: '50%',
        animation: 'dp-spin 0.75s linear infinite',
        flexShrink: 0,
      }} />
      {text && (
        <p style={{
          color: 'var(--brand-text-muted, #6b6b7b)',
          fontSize: 14,
          margin: 0,
          fontFamily: 'var(--font-body, sans-serif)',
        }}>
          {text}
        </p>
      )}
      <style>{`@keyframes dp-spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default Loader;
