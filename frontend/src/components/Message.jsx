import React from 'react';

const VARIANTS = {
  danger:  { bg: '#fee2e2', border: '#fca5a5', color: '#991b1b', icon: '✕' },
  success: { bg: '#d1fae5', border: '#6ee7b7', color: '#065f46', icon: '✓' },
  warning: { bg: '#fef3c7', border: '#fcd34d', color: '#92400e', icon: '⚠' },
  info:    { bg: '#dbeafe', border: '#93c5fd', color: '#1e40af', icon: 'ℹ' },
};

const Message = ({ variant = 'info', children, dismissible = false, onDismiss }) => {
  const v = VARIANTS[variant] || VARIANTS.info;
  return (
    <div style={{
      display: 'flex',
      alignItems: 'flex-start',
      gap: 10,
      background: v.bg,
      border: `1px solid ${v.border}`,
      borderRadius: 8,
      padding: '12px 16px',
      fontSize: 14,
      color: v.color,
      lineHeight: 1.6,
      margin: '8px 0',
    }}>
      <span style={{ fontWeight: 700, flexShrink: 0, fontSize: 15 }}>{v.icon}</span>
      <span style={{ flex: 1 }}>{children}</span>
      {dismissible && (
        <button
          onClick={onDismiss}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: v.color, fontSize: 16, padding: '0 4px', flexShrink: 0,
          }}
        >
          ×
        </button>
      )}
    </div>
  );
};

export default Message;
