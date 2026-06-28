import React, { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext(null);

export const useToast = () => useContext(ToastContext);

const ICONS = { success: '✓', danger: '✕', warning: '⚠', info: 'ℹ' };
const COLORS = {
  success: { bg: '#1a1a2e', accent: '#2d6a4f' },
  danger:  { bg: '#1a1a2e', accent: '#c0392b' },
  warning: { bg: '#1a1a2e', accent: '#c8a951' },
  info:    { bg: '#1a1a2e', accent: '#3498db' },
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, variant = 'success', duration = 3000) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, variant }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), duration);
  }, []);

  const toast = {
    success: (msg) => addToast(msg, 'success'),
    error:   (msg) => addToast(msg, 'danger'),
    warning: (msg) => addToast(msg, 'warning'),
    info:    (msg) => addToast(msg, 'info'),
  };

  return (
    <ToastContext.Provider value={toast}>
      {children}
      {/* Toast container */}
      <div style={{
        position: 'fixed', bottom: 24, right: 24,
        display: 'flex', flexDirection: 'column', gap: 10,
        zIndex: 10000,
      }}>
        {toasts.map(t => {
          const c = COLORS[t.variant] || COLORS.info;
          return (
            <div
              key={t.id}
              style={{
                background: c.bg,
                color: 'white',
                borderLeft: `4px solid ${c.accent}`,
                borderRadius: 10,
                padding: '12px 18px',
                fontSize: 14,
                fontWeight: 500,
                boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                minWidth: 240,
                maxWidth: 360,
                animation: 'toast-in .25s ease',
              }}
            >
              <span style={{
                width: 22, height: 22, borderRadius: '50%',
                background: c.accent,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 700, flexShrink: 0,
              }}>
                {ICONS[t.variant]}
              </span>
              {t.message}
            </div>
          );
        })}
      </div>
      <style>{`@keyframes toast-in { from { transform: translateX(60px); opacity: 0; } to { transform: none; opacity: 1; } }`}</style>
    </ToastContext.Provider>
  );
};
