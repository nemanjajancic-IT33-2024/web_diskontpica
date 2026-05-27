import React from 'react';
import { Link } from 'react-router-dom';

const STEPS = [
  { label: 'Prijava',   to: '/prijava' },
  { label: 'Dostava',   to: '/checkout' },
  { label: 'Plaćanje',  to: '/checkout' },
  { label: 'Pregled',   to: '/checkout' },
];

const CheckoutSteps = ({ step1, step2, step3, step4 }) => {
  const active = [step1, step2, step3, step4];
  return (
    <nav style={{ display: 'flex', justifyContent: 'center', gap: 0, marginBottom: 32 }} aria-label="Koraci kupovine">
      {STEPS.map((s, i) => {
        const isActive = active[i];
        return (
          <React.Fragment key={s.label}>
            {i > 0 && (
              <div style={{
                height: 1,
                width: 48,
                background: isActive ? 'var(--brand-accent)' : 'var(--brand-border)',
                alignSelf: 'center',
                flexShrink: 0,
                transition: 'background .2s',
              }} />
            )}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              {isActive ? (
                <Link to={s.to} style={{ textDecoration: 'none' }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%',
                    background: 'var(--brand-primary)', color: 'var(--brand-accent)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 700, fontSize: 13,
                  }}>
                    {i + 1}
                  </div>
                </Link>
              ) : (
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: 'var(--brand-border)', color: 'var(--brand-text-muted)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13,
                }}>
                  {i + 1}
                </div>
              )}
              <span style={{
                fontSize: 11, fontWeight: isActive ? 600 : 400,
                color: isActive ? 'var(--brand-text)' : 'var(--brand-text-muted)',
                whiteSpace: 'nowrap',
              }}>
                {s.label}
              </span>
            </div>
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default CheckoutSteps;
