import React from 'react';

const Star = ({ fill }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" style={{ verticalAlign: 'middle' }}>
    <defs>
      <linearGradient id={`sf-${fill}`}>
        <stop offset={`${fill * 100}%`} stopColor="#c8a951" />
        <stop offset={`${fill * 100}%`} stopColor="#e5e0d5" />
      </linearGradient>
    </defs>
    <polygon
      points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
      fill={`url(#sf-${fill})`}
      stroke="#c8a951"
      strokeWidth="1.5"
    />
  </svg>
);

const Rating = ({ value = 0, numReviews, text }) => {
  const stars = [1, 2, 3, 4, 5].map(s => {
    if (value >= s) return 1;
    if (value >= s - 0.5) return 0.5;
    return 0;
  });

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
      {stars.map((fill, i) => <Star key={i} fill={fill} />)}
      {numReviews !== undefined && (
        <span style={{ fontSize: 12, color: 'var(--brand-text-muted)', marginLeft: 4, fontWeight: 500 }}>
          ({numReviews})
        </span>
      )}
      {text && (
        <span style={{ fontSize: 12, color: 'var(--brand-text-muted)', marginLeft: 4 }}>
          {text}
        </span>
      )}
    </div>
  );
};

export default Rating;
