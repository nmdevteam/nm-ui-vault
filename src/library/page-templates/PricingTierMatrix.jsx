import React, { useState } from 'react';

const STYLES = `
.nmv-price-wrap {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}
.nmv-price-toggle {
  display: inline-flex;
  align-self: center;
  padding: 3px;
  border-radius: 999px;
  background: #0f172a;
  border: 1px solid rgba(148, 163, 184, 0.25);
}
.nmv-price-toggle button {
  border: none;
  background: transparent;
  color: #94a3b8;
  padding: 0.3rem 0.8rem;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
}
.nmv-price-toggle button.is-active {
  background: #2563eb;
  color: #fff;
}
.nmv-price-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(126px, 1fr));
  gap: 0.65rem;
}
.nmv-price-card {
  padding: 0.9rem;
  border-radius: 12px;
  background: #0f172a;
  border: 1px solid rgba(148, 163, 184, 0.2);
  color: #f8fafc;
}
.nmv-price-card.is-featured {
  border-color: #22d3ee;
  background: linear-gradient(160deg, #0d213d, #0f172a);
}
.nmv-price-name {
  font-size: 0.76rem;
  color: #94a3b8;
}
.nmv-price-num {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.45rem;
  font-weight: 700;
  margin: 0.25rem 0;
}
.nmv-price-feat {
  margin: 0;
  font-size: 0.72rem;
  color: #cbd5e1;
}
`;

export default function PricingTierMatrix() {
  const [annual, setAnnual] = useState(true);
  const plans = [
    { name: 'Hobby', price: annual ? '$0' : '$0', note: 'Open source forever', featured: false },
    { name: 'Studio', price: annual ? '$19' : '$24', note: 'Team UI kits & sync', featured: true },
    { name: 'Scale', price: annual ? '$49' : '$59', note: 'SSO & audit logs', featured: false }
  ];

  return (
    <>
      <style>{STYLES}</style>
      <div className="nmv-price-wrap">
        <div className="nmv-price-toggle">
          <button
            type="button"
            className={!annual ? 'is-active' : ''}
            onClick={() => setAnnual(false)}
          >
            Monthly
          </button>
          <button
            type="button"
            className={annual ? 'is-active' : ''}
            onClick={() => setAnnual(true)}
          >
            Annual (-20%)
          </button>
        </div>
        <div className="nmv-price-grid">
          {plans.map((p) => (
            <div key={p.name} className={`nmv-price-card ${p.featured ? 'is-featured' : ''}`}>
              <div className="nmv-price-name">{p.name}</div>
              <div className="nmv-price-num">{p.price}</div>
              <p className="nmv-price-feat">{p.note}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
