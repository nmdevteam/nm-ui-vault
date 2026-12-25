import React from 'react';

const STYLES = `
.nmv-metric-card {
  width: 100%;
  max-width: 268px;
  padding: 1.25rem;
  border-radius: 16px;
  background: #0f172a;
  border: 1px solid rgba(56, 189, 248, 0.22);
  color: #f8fafc;
}
.nmv-metric-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.7rem;
}
.nmv-metric-label {
  font-size: 0.8rem;
  color: #94a3b8;
}
.nmv-metric-live {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.7rem;
  font-family: 'JetBrains Mono', monospace;
  color: #22d3ee;
}
.nmv-metric-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: #22d3ee;
  box-shadow: 0 0 0 0 rgba(34, 211, 238, 0.65);
  animation: nmv-pulse-ring 1.8s infinite;
}
.nmv-metric-val {
  font-family: 'Space Grotesk', system-ui, sans-serif;
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1;
}
.nmv-metric-bars {
  display: flex;
  align-items: flex-end;
  gap: 5px;
  height: 40px;
  margin-top: 0.95rem;
}
.nmv-metric-bars span {
  flex: 1;
  border-radius: 4px 4px 2px 2px;
  background: linear-gradient(180deg, #22d3ee 0%, #2563eb 100%);
  opacity: 0.82;
}
@keyframes nmv-pulse-ring {
  70% { box-shadow: 0 0 0 8px rgba(34, 211, 238, 0); }
  100% { box-shadow: 0 0 0 0 rgba(34, 211, 238, 0); }
}
@media (prefers-reduced-motion: reduce) {
  .nmv-metric-dot { animation: none; }
}
`;

export default function MetricPulseCard({
  label = 'Lighthouse Score',
  value = '99 / 100',
  series = [38, 52, 48, 68, 62, 81, 76, 94, 88, 100]
}) {
  return (
    <>
      <style>{STYLES}</style>
      <div className="nmv-metric-card">
        <div className="nmv-metric-top">
          <span className="nmv-metric-label">{label}</span>
          <span className="nmv-metric-live">
            <span className="nmv-metric-dot" />
            LIVE
          </span>
        </div>
        <div className="nmv-metric-val">{value}</div>
        <div className="nmv-metric-bars" aria-hidden="true">
          {series.map((h, i) => (
            <span key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </>
  );
}
